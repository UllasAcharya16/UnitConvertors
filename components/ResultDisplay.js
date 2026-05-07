import React from 'react';

export default function ResultDisplay({ value, fromUnit, result, toUnit, formula }) {
  if (result === null && !formula) return null;

  return (
    <div className="result-display">
      <div className="result-value">
        {result} <span style={{ fontSize: '1.25rem' }}>{toUnit}</span>
      </div>
      <div className="result-label">
        {value} {fromUnit} = {result} {toUnit}
      </div>
      {formula && (
        <div className="result-formula">
          <strong>Formula:</strong> {formula}
        </div>
      )}
    </div>
  );
}
