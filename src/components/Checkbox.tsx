import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  wrapperClassName?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, wrapperClassName = '', className = '', ...props }) => {
  return (
    <div className={`form-group checkbox-group ${wrapperClassName}`}>
      <label className="checkbox-label">
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" className={className} {...props} />
          {label}
        </span>
      </label>
    </div>
  );
};
