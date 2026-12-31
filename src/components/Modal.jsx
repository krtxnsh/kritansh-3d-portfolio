import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ children, close, label, onKeyDown }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function keyboard(event) {
    onKeyDown?.(event);
    if (event.key !== "Tab" || event.defaultPrevented) return;
    const elements = [...ref.current.querySelectorAll(
      'button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]'
    )].filter(element => element.getClientRects().length);
    const first = elements[0], last = elements.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  return <dialog ref={ref} aria-label={label} onCancel={close} onKeyDown={keyboard}
    onClick={e => { if (e.target === ref.current) close(); }}>
    <div className="modal-surface">
      <button className="circle dismiss" onClick={close} aria-label="Close"><X size={20}/></button>
      {children}
    </div>
  </dialog>;
}
