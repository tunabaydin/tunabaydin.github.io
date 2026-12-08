import { useEffect, useId, useRef } from "react";

export default function NavDropdown({ label, items, open, onOpen, onClose }) {
  const id = useId();
  const dropdown = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event) {
      if (!dropdown.current.contains(event.target)) onClose();
    }

    function dismissWithEscape(event) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (dropdown.current.contains(document.activeElement)) {
        trigger.current.focus();
      }
      event.preventDefault();
      onClose();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [open, onClose]);

  function handlePointerLeave(event) {
    if (event.pointerType !== "mouse" || !open) return;
    if (panel.current.contains(document.activeElement)) trigger.current.focus();
    onClose();
  }

  return (
    <div
      ref={dropdown}
      className="nav-dropdown"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onOpen();
      }}
      onPointerLeave={handlePointerLeave}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
    >
      <button
        ref={trigger}
        className="nav-item nav-dropdown-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={open ? onClose : onOpen}
      >
        {label}
        <span className="nav-chevron" aria-hidden="true" />
      </button>
      <ul ref={panel} id={id} className="nav-dropdown-panel" inert={!open}>
        {items.map(({ href, label, divider, onSelect }) => (
          <li key={href} className={divider ? "nav-dropdown-divider" : undefined}>
            <a className="nav-item" href={href} onClick={(event) => { onSelect?.(event); onClose(); }}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
