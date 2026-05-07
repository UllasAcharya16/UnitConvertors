import React from 'react';
import Converter from '../components/Converter';

export default function Home() {
  return (
    <div className="glass-panel">
      <div className="panel-header">
        <h2>Unit Converter</h2>
        <p>Instantly convert between hundreds of units.</p>
      </div>
      <Converter />
    </div>
  );
}
