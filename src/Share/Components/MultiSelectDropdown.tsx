// import React from "react";

// export const MultiSelectDropdown = ({ label, options, value, onChange }: any) => (
//   <div>
//     <label className="mb-2 block text-sm font-semibold">{label}</label>
//     <select
//       multiple
//       value={value}
//       onChange={(e) =>
//         onChange(Array.from(e.target.selectedOptions, (option: any) => option.value))
//       }
//       className="w-full rounded-xl border border-gray-300 px-4 py-2"
//     >
//       {options.map((item: any) => (
//         <option key={item.value} value={item.value}>
//           {item.label}
//         </option>
//       ))}
//     </select>
//   </div>
// );







import React, { useState } from "react";

export const MultiSelectDropdown = ({
  label,
  options,
  value = [],
  onChange,
}: any) => {
  const [open, setOpen] = useState(false);

  const toggleOption = (val: string) => {
    if (value.includes(val)) {
      onChange(value.filter((v: string) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  return (
    <div className="w-full relative">
      {/* Label */}
      <label className="mb-1 block text-sm font-semibold">{label}</label>

      {/* Dropdown Box */}
      <div
        className="border border-gray-300 rounded px-3 py-2 bg-white cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {value.length > 0
          ? value.join(", ")
          : "Select options"}
      </div>

      {/* Dropdown List */}
      {open && (
        <div className="absolute z-10 w-full bg-white border rounded shadow max-h-48 overflow-auto mt-1">
          {options.map((item: any) => (
            <label
              key={item.value}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={value.includes(item.value)}
                onChange={() => toggleOption(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};