import React from "react";
import { createRoot } from "react-dom/client";
import { AlertCircle } from "lucide-react";

class ConfirmationDialog {
  static show(message: string, onConfirm: () => void) {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    const close = () => {
      root.unmount();
      container.remove();
    };

    root.render(
      /* 1. Placement: Top-Center for high visibility without blocking the view */
      <div className="fixed inset-x-0 top-6 z-[9999] flex justify-center px-4 pointer-events-none">
        {/* 2. Style: Slim, Horizontal "Action Bar" look */}
        <div className="pointer-events-auto w-full max-w-[450px] bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-4 flex items-center justify-between animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-red-50 rounded-full flex items-center justify-center">
              <AlertCircle size={16} className="text-red-600" />
            </div>
            {/* 1-2 Line Message: High-density text */}
            <p className="text-[13px] font-semibold text-slate-800 leading-tight">
              {message}
            </p>
          </div>

          {/* 3. Button Group: Small, pill-shaped for a modern app feel */}
          <div className="flex items-center gap-2 border-l border-slate-100 pl-4 ml-4">
            <button
              onClick={close}
              className="px-3 py-1.5 text-[12px] font-bold text-slate-500 hover:text-slate-700 transition-colors"
            >
              No
            </button>
            <button
              onClick={() => {
                onConfirm();
                close();
              }}
              className="px-4 py-1.5 text-[12px] font-bold bg-slate-900 hover:bg-black text-white rounded-lg shadow-sm transition-all active:scale-95"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>,
    );
  }
}

export default ConfirmationDialog;
