import * as React from 'react';
 export const DropdownField = ({
  label,
  value,
  onChange,
  options,
   className="",
   disabled=false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
   className?: string;
   disabled?:boolean;
}) => {
  return (
    <div className="mb-4 w-full">
      <label className="mb-1 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
         className={`${className}h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400 `}
        // className=" w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
      >
        {/* <option value="">Select</option> */}
        {options.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

  