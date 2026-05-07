import conversions from '../data/conversions.json';

/**
 * Get a sorted array of all unique units available in the system.
 */
export function getAvailableUnits() {
  const units = new Set();
  conversions.forEach(c => {
    units.add(c.from);
    units.add(c.to);
  });
  return Array.from(units).sort();
}

/**
 * Convert a value from one unit to another.
 * Handles both direct and reverse conversions based on the dataset.
 */
export function convert(value, fromUnit, toUnit) {
  const numValue = parseFloat(value);
  
  if (isNaN(numValue)) {
    return { error: 'Please enter a valid numeric value.' };
  }
  
  if (!fromUnit || !toUnit) {
    return { error: 'Please select both units.' };
  }

  if (fromUnit === toUnit) {
    return { result: numValue, formula: 'Value remains unchanged' };
  }

  // 1. Check for a direct conversion match
  const directMatch = conversions.find(c => c.from === fromUnit && c.to === toUnit);
  if (directMatch) {
    const factor = directMatch.factor;
    const offset = directMatch.offset || 0;
    const result = numValue * factor + offset;
    
    let formulaStr = `Multiply by ${factor}`;
    if (offset !== 0) formulaStr += ` and add ${offset}`;
    
    return { 
      result: Number(result.toFixed(6)), // Round to 6 decimal places for cleanliness
      formula: formulaStr 
    };
  }

  // 2. Check for a reverse conversion match
  const reverseMatch = conversions.find(c => c.to === fromUnit && c.from === toUnit);
  if (reverseMatch) {
    const factor = reverseMatch.factor;
    const offset = reverseMatch.offset || 0;
    const result = (numValue - offset) / factor;
    
    let formulaStr = offset !== 0 
      ? `Subtract ${offset} and divide by ${factor}` 
      : `Divide by ${factor}`;
      
    return { 
      result: Number(result.toFixed(6)),
      formula: formulaStr
    };
  }

  // 3. If no match found, it's an invalid/unsupported conversion path
  return { 
    error: `Conversion from ${fromUnit} to ${toUnit} is not supported.` 
  };
}
