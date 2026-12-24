import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { endOfMonth } from 'date-fns';
import { toStartOfDayUtc } from '../utils';

function IsEndOfMonth(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isEndOfMonth',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown) {
          if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
            return false;
          }

          return (
            value.getTime() === toStartOfDayUtc(endOfMonth(value)).getTime()
          );
        },

        defaultMessage(args: ValidationArguments) {
          return `${args.property} must be the end of the month`;
        },
      },
    });
  };
}

export default IsEndOfMonth;
