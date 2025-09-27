import { IsString, IsDateString, IsNumber, IsIn } from 'class-validator';
import { MetricType } from '../repository/entities/metric.schema';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMetricDto {
  @IsString()
  userId: string;

  @ApiProperty({ enum: MetricType, example: MetricType.Distance })
  @IsIn([MetricType.Distance, MetricType.Temperature])
  type: MetricType;

  @ApiProperty({
    description: 'Date of metric record',
    example: '2025-09-27T00:00:00Z',
  })
  @IsDateString()
  date: string; // ISO string

  @ApiProperty({ description: 'Metric value', example: 10 })
  @IsNumber()
  value: number;

  @ApiProperty({
    description: 'Unit of measurement',
    example: 'm',
  })
  @IsString()
  unit: string;
}
