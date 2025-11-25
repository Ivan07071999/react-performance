'use client';
import { PropsWithChildren, useState } from "react";
import ReactDOM from "react-dom";
import './Modal.css';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void
}

const Modal = ({isOpen, onClose, children}: PropsWithChildren<ModalProps>) => {
  const[isMounted] = useState(() => typeof window !== 'undefined');

  if (!isOpen || !isMounted) {
    return null;
  }

  const portal = document.body;

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          ✕
        </button>
        <p>Select new options:</p>
        <div className="modal-content">{children}</div>
      </div>
    </div>,
    portal
  );
};

export default Modal;
