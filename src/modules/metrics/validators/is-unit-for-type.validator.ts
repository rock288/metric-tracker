// src/common/validators/is-unit-for-type.validator.ts
import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';
import { MetricType } from '../repository/entities/metric.schema';
import { GetChartQueryDto } from '../dtos/query-metrics.dto';

const distanceUnits = ['m', 'cm', 'in', 'ft', 'yd'];
const temperatureUnits = ['C', 'F', 'K'];

export function IsUnitForType(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: GetChartQueryDto, propertyName: string) {
    registerDecorator({
      name: 'isUnitForType',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [property],
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          const type = (args.object as any)[relatedPropertyName];

          if (type === MetricType.Distance) {
            return distanceUnits.includes(value);
          }
          if (type === MetricType.Temperature) {
            return temperatureUnits.includes(value);
          }
          return false;
        },
        defaultMessage(args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          const type = (args.object as any)[relatedPropertyName];
          if (type === MetricType.Distance) {
            return `Unit must be one of: ${distanceUnits.join(', ')}`;
          }
          if (type === MetricType.Temperature) {
            return `Unit must be one of: ${temperatureUnits.join(', ')}`;
          }
          return 'Invalid unit';
        },
      },
    });
  };
}
