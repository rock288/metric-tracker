import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MetricDocument = Metric & Document;

export enum MetricType {
  Distance = 'Distance',
  Temperature = 'Temperature',
}

export type DistanceUnit = 'm' | 'cm' | 'in' | 'ft' | 'yd';
export type TempUnit = 'C' | 'F' | 'K';
export type Unit = DistanceUnit | TempUnit;

@Schema({ timestamps: true })
export class Metric {
  @Prop({ required: true }) userId: string;
  @Prop({ required: true, enum: MetricType }) type: MetricType;
  @Prop({ required: true }) date: Date;
  @Prop({ required: true, type: Number }) value: number;
  @Prop({ required: true }) unit: string;
}

export const MetricSchema = SchemaFactory.createForClass(Metric);
MetricSchema.index({ userId: 1, type: 1, date: -1 });
