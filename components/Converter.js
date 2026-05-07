import React, { useState, useEffect } from 'react';
import { getAvailableUnits, convert } from '../utils/convert';
import ResultDisplay from './ResultDisplay';

export default function Converter() {
  const [units, setUnits] = useState([]);
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  
  const [resultData, setResultData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const available = getAvailableUnits();
    setUnits(available);
    if (available.length > 0) {
      setFromUnit(available[0]);
      setToUnit(available[1] || available[0]);
    }
  }, []);

  const handleConvert = () => {
    setErrorMsg('');
    setResultData(null);
    
    if (!value && value !== '0') {
      setErrorMsg('Please enter a valid numeric value.');
      return;
    }

    const { result, formula, error } = convert(value, fromUnit, toUnit);
    
    if (error) {
      setErrorMsg(error);
    } else {
      setResultData({
        value,
        fromUnit,
        result,
        toUnit,
        formula
      });
    }
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setResultData(null);
    setErrorMsg('');
  };

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Value to Convert</label>
        <input 
          type="number" 
          className="form-input" 
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setErrorMsg('');
          }}
          placeholder="Enter a number..."
        />
      </div>

      <div className="swap-container">
        <div className="form-group">
          <label className="form-label">From Unit</label>
          <select 
            className="form-select"
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
          >
            {units.map(u => (
              <option key={`from-${u}`} value={u}>{u}</option>
            ))}
          </select>
        </div>

        <button 
          className="btn-swap" 
          onClick={handleSwap}
          title="Swap units"
        >
          <svg viewBox="0 0 24 24">
            <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
          </svg>
        </button>

        <div className="form-group">
          <label className="form-label">To Unit</label>
          <select 
            className="form-select"
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
          >
            {units.map(u => (
              <option key={`to-${u}`} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      {errorMsg && (
        <div className="error-msg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          {errorMsg}
        </div>
      )}

      <button className="btn-primary" onClick={handleConvert}>
        Convert Now
      </button>

      {resultData && (
        <ResultDisplay 
          value={resultData.value}
          fromUnit={resultData.fromUnit}
          result={resultData.result}
          toUnit={resultData.toUnit}
          formula={resultData.formula}
        />
      )}
    </div>
  );
}
