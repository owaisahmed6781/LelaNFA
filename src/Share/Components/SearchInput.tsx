import * as React from 'react';

export const SearchInput = ({ value, onChange,  className = "",placeholder = 'Search...' }: any) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
      className={`border border-gray-300 outline-none ${className}`}
  />
);
