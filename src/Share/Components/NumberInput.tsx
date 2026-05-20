import React from 'react';
export const NumberInput = ({ label, value,className, onChange }: any) => (
  <div>
    <label className="mb-2 block text-sm font-semibold">{label}</label>
    <input
      type="number"
      placeholder="0.00"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${className}`}
    />
  </div>
);
