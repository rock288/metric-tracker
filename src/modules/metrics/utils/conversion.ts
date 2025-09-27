/**
 * Convert distance value to meters as base unit.
 * @param {number} value - Distance value to convert.
 * @param {'m' | 'cm' | 'in' | 'ft' | 'yd'} unit - Unit of the input value.
 * @returns {number} Distance in meters.
 * @throws {Error} If the unit is unsupported.
 */
const distanceToMeters = (value: number, unit: string): number => {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'in':
      return value * 0.0254;
    case 'ft':
      return value * 0.3048;
    case 'yd':
      return value * 0.9144;
    default:
      throw new Error(`Unsupported distance unit: ${unit}`);
  }
};

/**
 * Convert meters into the requested unit.
 * @param {number} meters - Distance in meters.
 * @param {'m' | 'cm' | 'in' | 'ft' | 'yd'} unit - Target unit.
 * @returns {number} Distance in the requested unit.
 * @throws {Error} If the unit is unsupported.
 */
const metersToUnit = (meters: number, unit: string): number => {
  switch (unit) {
    case 'm':
      return meters;
    case 'cm':
      return meters * 100;
    case 'in':
      return meters / 0.0254;
    case 'ft':
      return meters / 0.3048;
    case 'yd':
      return meters / 0.9144;
    default:
      throw new Error(`Unsupported distance unit: ${unit}`);
  }
};

/**
 * Convert temperature value to Celsius as base unit.
 * @param {number} value - Temperature value to convert.
 * @param {'C' | 'F' | 'K'} unit - Unit of the input value.
 * @returns {number} Temperature in Celsius.
 * @throws {Error} If the unit is unsupported.
 */
const tempToC = (value: number, unit: string): number => {
  switch (unit) {
    case 'C':
      return value;
    case 'F':
      return (value - 32) * (5 / 9);
    case 'K':
      return value - 273.15;
    default:
      throw new Error(`Unsupported temp unit: ${unit}`);
  }
};

/**
 * Convert Celsius temperature into the requested unit.
 * @param {number} celsius - Temperature in Celsius.
 * @param {'C' | 'F' | 'K'} unit - Target unit.
 * @returns {number} Temperature in the requested unit.
 * @throws {Error} If the unit is unsupported.
 */
const cToTemp = (celsius: number, unit: string): number => {
  switch (unit) {
    case 'C':
      return celsius;
    case 'F':
      return (celsius * 9) / 5 + 32;
    case 'K':
      return celsius + 273.15;
    default:
      throw new Error(`Unsupported temp unit: ${unit}`);
  }
};

export { distanceToMeters, metersToUnit, tempToC, cToTemp };
