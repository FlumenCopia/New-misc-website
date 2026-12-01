'use client';

import React from 'react';
import Link from 'next/link';

export default function GlobalError({ error, reset }) {
  return (
    <main
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        backgroundColor: '#ffffff',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '520px', width: '100%' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
          Something went wrong
        </h1>
        <p style={{ color: '#475569', marginBottom: '24px', lineHeight: 1.6 }}>
          We encountered a temporary error loading this page. Please retry or return to the homepage.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => reset && reset()}
            style={{
              backgroundColor: '#f5a623',
              color: '#0f172a',
              border: 'none',
              fontWeight: 700,
              padding: '10px 22px',
              borderRadius: '9999px',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
          <Link
            href="/"
            style={{
              border: '1px solid #cbd5e1',
              color: '#0f172a',
              fontWeight: 600,
              padding: '10px 22px',
              borderRadius: '9999px',
              textDecoration: 'none',
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
