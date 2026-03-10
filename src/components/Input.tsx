import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  error?: string;
  wrapperClassName?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, wrapperClassName = '', className = '', id, ...props }) => {
  return (
    <div className={`form-group ${wrapperClassName}`}>
      <label htmlFor={id}><span>{label}</span></label>
      <input id={id} className={className} {...props} />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};
