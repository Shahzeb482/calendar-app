import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: React.ReactNode;
  wrapperClassName?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, wrapperClassName = '', className = '', id, ...props }) => {
  return (
    <div className={`form-group ${wrapperClassName}`}>
      <label htmlFor={id}>{label}</label>
      <textarea id={id} className={className} {...props} />
    </div>
  );
};
