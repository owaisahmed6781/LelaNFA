import * as React from 'react';

interface ICommonButtonProps {
  text: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'back' | 'submit' | 'approve' | 'reject' | 'secondary' | 'Search' | 'Submit' | 'SaveasDraft' | 'Cancel' | 'Reset' | 'Get Pendency Report';
  disabled?: boolean;
  className?: string;
}

const CommonButton: React.FC<ICommonButtonProps> = ({
  text,
  onClick,
  type = 'button',
  variant = 'secondary',
  disabled = false,
  className = "",
}) => {
  const variantClasses: Record<string, string> = {
    back:
      'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 hover:border-slate-400',
    submit:
      'bg-blue-600 text-white hover:bg-blue-700',
    approve:
      'bg-emerald-600 text-white hover:bg-emerald-700',
    reject:
      'bg-red-600 text-white hover:bg-red-700',
    secondary:
      'bg-violet-600 text-white hover:bg-violet-700',
    Search:
      'bg-black  text-white hover:bg-black ',
    Submit:
      'bg-black  text-white hover:bg-black ',
    SaveasDraft:
      'bg-black  text-white hover:bg-black ',
    Cancel:
      'bg-red-500  text-white hover:bg-red-600 ',
    Reset:
      'bg-red-500  text-white hover:bg-red-600 ',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${className}
       inline-flex items-center justify-center
     rounded-md
          px-5 py-1
       
         text-sm font-semibold
         transition-all duration-200
         shadow-md hover:shadow-lg
         hover:-translate-y-0.5
         focus:outline-none focus:ring-2 focus:ring-offset-2
         disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
        ${variantClasses[variant]}
      `}
    >
      {text}
    </button>
  );
};

export default CommonButton;





