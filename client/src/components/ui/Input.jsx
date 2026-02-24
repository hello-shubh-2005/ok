import { forwardRef } from 'react';
import '../../../styles/components/input.css';

const Input = forwardRef(
  (
    {
      label,
      error,
      icon: Icon,
      type = 'text',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className={`input-group ${className || ''}`}>
        {label && <label className="input-label">{label}</label>}
        <div className="input-wrapper">
          {Icon && <Icon className="input-icon" size={18} />}
          <input
            ref={ref}
            type={type}
            className={`input ${Icon ? 'input-with-icon' : ''} ${error ? 'input-error' : ''}`}
            {...props}
          />
        </div>
        {error && <span className="input-error-message">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;