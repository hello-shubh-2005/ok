import { forwardRef, useEffect } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import '../../styles/components/modal.css';

const Modal = forwardRef(
  (
    {
      isOpen = false,
      onClose,
      title,
      children,
      footer,
      size = 'md',
      closeButton = true,
      className,
    },
    ref
  ) => {
    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }

      return () => {
        document.body.style.overflow = 'unset';
      };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
      <>
        <div className="modal-overlay" onClick={onClose}></div>
        <div
          ref={ref}
          className={clsx(
            'modal',
            `modal-${size}`,
            className
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          {title && (
            <div className="modal-header">
              <h2 className="modal-title">{title}</h2>
              {closeButton && (
                <button
                  className="modal-close-btn"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <X size={24} />
                </button>
              )}
            </div>
          )}

          {/* Body */}
          <div className="modal-body">{children}</div>

          {/* Footer */}
          {footer && <div className="modal-footer">{footer}</div>}
        </div>
      </>
    );
  }
);

Modal.displayName = 'Modal';

export default Modal;