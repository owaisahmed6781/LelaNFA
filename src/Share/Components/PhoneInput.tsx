import React from 'react';
export const PhoneInput = ({ label, value, onChange }: any) => (
  <div>
    <label className="mb-2 block text-sm font-semibold">{label}</label>
    <input
      type="tel"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-gray-300 px-4 py-2"
    />
  </div>
);