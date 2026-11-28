import { useLayoutEffect, useRef } from "react";

export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  const isOpen = Boolean(title);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      id="modal"
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {isOpen && (
        <div id="inside">
          <button className="close" aria-label="Close" onClick={onClose}>×</button>
          <h2 id="dialog-title">{title}</h2>
          {children}
        </div>
      )}
    </dialog>
  );
}
