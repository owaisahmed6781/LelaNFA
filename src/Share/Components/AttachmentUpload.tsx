
import * as React from 'react';
export const AttachmentUpload = ({
  label,
  accept,
  onChange,
  multiple = true,
}: {
  label: string;
  onChange: (files: FileList | null) => void;
  multiple?: boolean;
  accept:string
}) => {
  return (
    <div className="mb-4 w-full">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
       accept=".pdf,.jpg,.jpeg" 
        type="file"
        multiple={multiple}
        onChange={(e) => onChange(e.target.files)}
        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm file:mr-4 file:rounded-lg file:border-0 file:bg-gray-300 file:px-4 file:py-2 file:text-black hover:file:bg-gray-400"
      />
    </div>
  );
};
