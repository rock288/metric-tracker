// src/metrics/dto/metric-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class MetricResponseDto {
  @ApiProperty()
  userId: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  unit: string;

  @ApiProperty()
  value: number;

  @ApiProperty()
  date: Date;
}
