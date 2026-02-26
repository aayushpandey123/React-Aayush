import React from 'react';
import './Header.css';

// Simple header with title and optional subtitle
export default function Header({ title, subtitle }) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </header>
  );
}
