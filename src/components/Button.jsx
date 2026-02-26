import React from 'react';
import './Button.css';

// Reusable button with variant support
export default function Button({ children, onClick, variant = 'primary', type = 'button', disabled }) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
