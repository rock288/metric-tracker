import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { MetricsService } from '../repository/service/metrics.service';
import { CreateMetricDto } from '../dtos/create-metric.dto';
import { MetricType } from '../repository/entities/metric.schema';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { MetricResponseDto } from '../dtos/metric-response.dto';
import {
  GetChartQueryDto,
  GetMetricsQueryDto,
} from '../dtos/query-metrics.dto';

@ApiTags('Metrics')
@Controller('metrics')
export class MetricsController {
  constructor(private readonly svc: MetricsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new metric' })
  @ApiOkResponse({ type: MetricResponseDto })
  async create(@Body() dto: CreateMetricDto) {
    return this.svc.create(dto);
  }

  @Get('list')
  @ApiOperation({ summary: 'Get all metrics by type' })
  @ApiOkResponse({ type: [MetricResponseDto] })
  async list(@Query() q: GetMetricsQueryDto) {
    return this.svc.list(q.userId, q.type as MetricType, q.unit);
  }

  @Get('chart')
  @ApiOperation({ summary: 'Get chart data (latest metric per day)' })
  @ApiOkResponse({ type: [MetricResponseDto] })
  async chart(@Query() q: GetChartQueryDto) {
    const months = q.months ? q.months : 1;
    return this.svc.getChartData(
      q.userId,
      q.type as MetricType,
      months,
      q.unit,
    );
  }
}
