import * as React from 'react';
export const TextAreaField = ({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
  className=""
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  className:string
}) => {
  return (
    <div className="mb-4 w-full">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${className}w-full  border border-gray-300 px-4 py-2 text-sm outline-none transition `}
      />
    </div>
  );
};
