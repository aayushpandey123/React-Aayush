import React from 'react';
import './Badge.css';

// variant could be 'status', 'top' etc.
export default function Badge({ children, variant = 'status' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}
