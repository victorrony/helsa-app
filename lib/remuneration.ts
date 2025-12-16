/**
 * Calculates the shift value based on category base value, duration, and type.
 *
 * @param {number} baseValue - Hourly rate for the category
 * @param {number} duration - Duration in hours (2, 4, 6, 8)
 * @param {string} type - 'DIURNAL', 'NOCTURNAL', 'HOLIDAY', 'HOLIDAY_NOCTURNAL'
 * @returns {number} Calculated total value for the shift
 */
export function calculateShiftValue(baseValue: number, duration: number, type: string): number {
  let multiplier = 1.0;

  switch (type) {
    case 'DIURNAL':
      multiplier = 1.0;
      break;
    case 'NOCTURNAL':
      multiplier = 1.15; // +15%
      break;
    case 'HOLIDAY':
      multiplier = 3.0; // Base + 200% = 300%
      break;
    case 'HOLIDAY_NOCTURNAL':
      multiplier = 3.2; // Base + 220% = 320%
      break;
    default:
      multiplier = 1.0;
  }

  // Logic from requirements:
  // "Hora Base: O cálculo para turnos de 2h e 6h deve ser feito a partir da Hora Base mostrada na tabela."
  // Assuming baseValue IS the "Hora Base" (hourly rate).
  
  const totalValue = baseValue * duration * multiplier;
  
  return parseFloat(totalValue.toFixed(2));
}

export const SHIFT_TYPES = {
  DIURNAL: 'DIURNAL',
  NOCTURNAL: 'NOCTURNAL',
  HOLIDAY: 'HOLIDAY',
  HOLIDAY_NOCTURNAL: 'HOLIDAY_NOCTURNAL',
};

export const SHIFT_DURATIONS = [2, 4, 6, 8];
