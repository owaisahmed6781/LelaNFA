import React from 'react';
export const PasswordInput = ({ label, value, onChange }: any) => {
  const [show, setShow] = React.useState(false);

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="flex rounded-xl border border-gray-300 overflow-hidden">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2 outline-none"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="bg-gray-100 px-4"
        >
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
    </div>
  );
};
