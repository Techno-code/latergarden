import { useLayoutEffect, useRef } from "react";

export function Dialog({
  title,
  onClose,
  closeOnBackdropOrEscape = true,
  expanded,
  children,
}) {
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
      className={expanded ? "dialog-expanded" : undefined}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        if (closeOnBackdropOrEscape) onClose();
      }}
      onClick={(event) => {
        if (closeOnBackdropOrEscape && event.target === event.currentTarget) onClose();
      }}
    >
      {isOpen && (
        <div id="inside">
          <header className="dialog-heading">
            <h2 id="dialog-title">{title}</h2>
            <button type="button" className="close" aria-label="Close" onClick={onClose}>×</button>
          </header>
          <div className="dialog-content">{children}</div>
        </div>
      )}
    </dialog>
  );
}
