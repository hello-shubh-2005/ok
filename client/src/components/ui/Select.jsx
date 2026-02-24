import { forwardRef } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';
import '../../styles/components/select.css';

const Select = forwardRef(
  (
    {
      label,
      options = [],
      error,
      fullWidth = true,
      disabled = false,
      className,
      required,
      ...props
    },
    ref
  ) => {
    return (
      <div className={clsx('select-wrapper', fullWidth && 'select-full-width')}>
        {label && (
          <label className="select-label">
            {label}
            {required && <span className="select-required">*</span>}
          </label>
        )}

        <div className={clsx('select-container', error && 'select-error')}>
          <select
            ref={ref}
            className={clsx('select', className)}
            disabled={disabled}
            {...props}
          >
            <option value="">Select an option</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="select-icon" size={20} />
        </div>

        {error && <span className="select-error-text">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;