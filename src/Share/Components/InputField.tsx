import * as React from 'react';

interface IInputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className:string;
  
}

export const InputField: React.FC<IInputFieldProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  disabled = false,
  error,
  className,
}) => {
  return (
    <div className="inputWrapper">
      <label className="inputLabel">
        {label}
        {required && <span className="requiredText">*</span>}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`inputField ${error ? 'inputFieldError' : ''}${className}`}
      />

      {error && <span className="errorText">{error}</span>}
    </div>
  );
};