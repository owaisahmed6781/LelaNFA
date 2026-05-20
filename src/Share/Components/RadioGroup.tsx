import * as React from 'react';
export const RadioGroup = ({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) => {
  return (
    <div className="mb-4 w-full">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <div className="flex flex-wrap gap-4">
        {options.map((item) => (
          <label
            key={item.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
          >
            <input
              type="radio"
              value={item.value}
              checked={value === item.value}
              onChange={(e) => onChange(e.target.value)}
              className="text-orange-500 focus:ring-orange-400"
            />
            {item.label}
          </label>
        ))}
      </div>
    </div>
  );
};