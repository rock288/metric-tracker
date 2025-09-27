// src/metrics/dto/query-metrics.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsNumber } from 'class-validator';
import { MetricType } from '../repository/entities/metric.schema';
import { IsUnitForType } from '../validators/is-unit-for-type.validator';

export class GetMetricsQueryDto {
  @ApiProperty({ description: 'User ID' })
  @IsString()
  userId: string;

  @ApiProperty({ enum: MetricType })
  @IsEnum(MetricType)
  type: MetricType;

  @ApiProperty({ description: 'Optional unit to convert', required: false })
  @IsOptional()
  @IsString()
  unit?: string;
}

export class GetChartQueryDto {
  @ApiProperty({ description: 'User ID' })
  @IsString()
  userId: string;

  @ApiProperty({ enum: MetricType })
  @IsEnum(MetricType)
  type: MetricType;

  @ApiProperty({ description: 'Number of months', example: 1 })
  @IsNumber()
  months: number;

  @ApiProperty({ description: 'Optional unit to convert', required: false })
  @IsOptional()
  @IsUnitForType('type', { message: 'Unit does not match MetricType' })
  @IsString()
  unit?: string;
}
