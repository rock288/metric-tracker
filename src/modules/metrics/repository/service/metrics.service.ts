import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, PipelineStage } from 'mongoose';
import { CreateMetricDto } from '../../dtos/create-metric.dto';
import {
  distanceToMeters,
  metersToUnit,
  tempToC,
  cToTemp,
} from '../../utils/conversion';
import { Metric, MetricDocument, MetricType } from '../entities/metric.schema';

@Injectable()
export class MetricsService {
  constructor(
    @InjectModel(Metric.name) private metricModel: Model<MetricDocument>,
  ) {}

  async create(dto: CreateMetricDto) {
    const doc = new this.metricModel({
      userId: dto.userId,
      type: dto.type,
      date: new Date(dto.date),
      value: dto.value,
      unit: dto.unit,
    });
    return doc.save();
  }

  // List all metrics for user + type (optionally convert to requested unit)
  async list(userId: string, type: MetricType, toUnit?: string) {
    const docs = await this.metricModel
      .find({ userId, type })
      .sort({ date: 1 })
      .lean();
    if (!toUnit) return docs;
    return docs.map((d) => ({
      ...d,
      value: this.convertValue(d.value, d.unit, toUnit, type),
      unit: toUnit,
    }));
  }

  // Helper to convert value between units of same type
  private convertValue(
    value: number,
    from: string,
    to: string,
    type: MetricType,
  ) {
    if (type === MetricType.Distance) {
      const meters = distanceToMeters(value, from);
      return Number(metersToUnit(meters, to).toFixed(6));
    } else {
      const c = tempToC(value, from);
      return Number(cToTemp(c, to).toFixed(2));
    }
  }

  // Get latest metric per day for a time range (months)
  async getChartData(
    userId: string,
    type: MetricType,
    months: number,
    toUnit?: string,
  ) {
    const end = new Date();
    const start = new Date();
    start.setMonth(start.getMonth() - months); // include current month if months=1 -> last 1 month
    start.setHours(0, 0, 0, 0);

    const pipeline: PipelineStage[] = [
      { $match: { userId, type, date: { $gte: start, $lte: end } } },
      { $sort: { date: -1 } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          doc: { $first: '$$ROOT' },
        },
      },
      { $replaceRoot: { newRoot: '$doc' } },
      { $sort: { date: 1 } },
    ];

    const docs: MetricDocument[] = await this.metricModel
      .aggregate(pipeline)
      .exec();

    if (!toUnit) return docs;

    return docs.map((d) => ({
      ...d,
      value: this.convertValue(d.value, d.unit, toUnit, type),
      unit: toUnit,
    }));
  }
}
