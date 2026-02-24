import { forwardRef } from 'react';
import '../../../styles/components/button.css';

const Button = forwardRef(
  (
    {
      variant = 'primary',
      size = 'md',
      icon: Icon,
      children,
      disabled,
      loading,
      fullWidth,
      className,
      ...props
    },
    ref
  ) => {
    const buttonClass = `
      btn
      btn-${variant}
      btn-${size}
      ${fullWidth ? 'btn-full' : ''}
      ${disabled || loading ? 'btn-disabled' : ''}
      ${className || ''}
    `.trim();

    return (
      <button
        ref={ref}
        className={buttonClass}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <span className="btn-spinner"></span>
            {children}
          </>
        ) : (
          <>
            {Icon && <Icon size={18} />}
            {children}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;