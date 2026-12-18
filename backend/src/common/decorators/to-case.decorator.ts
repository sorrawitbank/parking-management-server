import { Transform } from 'class-transformer';

/**
 * Converts a string to the specified case.
 *
 * @param toCase - The case to convert the string to.
 * @default 'Upper'
 *
 * @returns A transformer that converts the string to the specified case.
 */
function ToCase(toCase: 'Upper' | 'Lower' = 'Upper') {
  return Transform(({ value }) =>
    typeof value === 'string'
      ? toCase === 'Upper'
        ? value.toUpperCase()
        : value.toLowerCase()
      : value,
  );
}

export default ToCase;
