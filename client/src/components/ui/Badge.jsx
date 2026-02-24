import '../../../styles/components/badge.css';

const Badge = ({ children, variant = 'primary', className, ...props }) => {
  return (
    <span className={`badge badge-${variant} ${className || ''}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;