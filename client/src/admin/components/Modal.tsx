import { X } from "lucide-react";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
};

const Modal = ({
  open,
  title,
  onClose,
  children,
  footer,
}: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm">
      <div className="flex h-screen items-center justify-center p-6">
        <div className="flex h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between border-b bg-white px-6 py-5">
            <h2 className="text-2xl font-bold">{title}</h2>

            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={24} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="hide-scrollbar flex-1 overflow-y-auto px-6 py-6">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="border-t bg-white px-6 py-5">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;