import React from 'react';
import './Input.css';

export default function Input({ label, value, onChange, type = 'text', placeholder, name, ...rest }) {
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...rest}
      />
    </div>
  );
}
