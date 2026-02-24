import { clsx } from 'clsx';
import '../../styles/components/card.css';

const Card = (
  {
    children,
    className,
    hoverable = false,
    shadow = 'md',
    padding = 'md',
    ...props
  }
) => {
  return (
    <div
      className={clsx(
        'card',
        `card-shadow-${shadow}`,
        `card-padding-${padding}`,
        hoverable && 'card-hoverable',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;