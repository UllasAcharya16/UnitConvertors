import React from 'react';
import Head from 'next/head';

export default function Navbar() {
  return (
    <>
      <Head>
        <title>OmniConvert | Premium Unit Converter</title>
        <meta name="description" content="A premium, simple, and responsive unit converter application." />
      </Head>
      <nav className="navbar">
        <h1>OmniConvert</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Fast & Reliable
          </span>
        </div>
      </nav>
    </>
  );
}
