import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ children, close, label, onKeyDown }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-label={label} onCancel={close} onKeyDown={onKeyDown}
    onClick={e => { if (e.target === ref.current) close(); }}>
    <button className="circle dismiss" onClick={close} aria-label="Close"><X size={20}/></button>
    {children}
  </dialog>;
}
