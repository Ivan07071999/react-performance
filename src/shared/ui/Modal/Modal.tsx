'use client';

import { useEffect, useState, type PropsWithChildren } from 'react';
import ReactDOM from 'react-dom';
import './Modal.css';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Modal({
  isOpen,
  onClose,
  children,
}: PropsWithChildren<ModalProps>) {
  const [isMounted] = useState(() => typeof window !== 'undefined');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscape);
      };
    }

    document.body.style.overflow = '';
  }, [isOpen, onClose]);

  if (!isOpen || !isMounted) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <div className="modal-content">{children}</div>
      </div>
    </div>,
    document.body
  );
}
