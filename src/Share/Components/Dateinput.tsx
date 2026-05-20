import React from 'react';

interface DatePickerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  min?: string;
  max?: string;
  className?: string;

}

const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  value,
  onChange,
  required = false,
  min,
  max,
  className,

}) => {
  return (
    <div className="mb-4 w-full">
      <label className="mb-1 block text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"

        // className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
      />
    </div>
  );
};

export default DatePickerField;