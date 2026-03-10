import React from 'react';
import { Check } from 'lucide-react';

interface ColorPickerProps {
  colors: string[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
  label?: string;
  wrapperClassName?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ 
  colors, 
  selectedColor, 
  onSelectColor, 
  label = "Event Color",
  wrapperClassName = ''
}) => {
  return (
    <div className={`form-group ${wrapperClassName}`}>
      <label><span>{label}</span></label>
      <div className="color-picker">
        {colors.map(color => (
          <button
            key={color}
            type="button"
            className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => onSelectColor(color)}
            aria-label={`Select color ${color}`}
          >
            {selectedColor === color && <Check size={14} className="swatch-check" />}
          </button>
        ))}
      </div>
    </div>
  );
};
