/**
 * Complete list of Porsche models for the booking form
 */

export const PORSCHE_MODELS = [
  // Current Models
  '911 (992)',
  '911 (991)',
  '911 (997)',
  '911 (996)',
  '911 (993)',
  '911 (964)',
  '911 (930)',
  '911 (G-body)',
  '911 (Classic)',
  'Taycan',
  'Taycan Cross Turismo',
  'Cayenne (E3)',
  'Cayenne (958)',
  'Cayenne (955/957)',
  'Macan',
  'Macan Electric',
  'Panamera (971)',
  'Panamera (970)',
  '718 Cayman',
  '718 Boxster',
  '718 Spyder',

  // Previous Generation Sports Cars
  'Cayman (987/981)',
  'Boxster (987/981)',
  'Boxster (986)',
  'Carrera GT',

  // Classic Models
  '944',
  '968',
  '928',
  '924',
  '914',
  '959',

  // Other/Unknown
  'Other (specify in symptoms)',
];

export const YEAR_RANGE = {
  min: 1964,
  max: new Date().getFullYear() + 1, // Include next model year
};

export function generateYearOptions(): number[] {
  const years: number[] = [];
  for (let year = YEAR_RANGE.max; year >= YEAR_RANGE.min; year--) {
    years.push(year);
  }
  return years;
}
