import { useState } from "react";
import Dashboard from "./Dashboard";
import DaChat from "./DaChat";

export default function PulsatingModal() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Pulsating Button */}
      <button
        className="btnClique pm-pulse-button"
        style={{backgroundColor:"salmon",color:"white"}}
        onClick={() => setOpen(true)}
      >
        Enter Da Chat
      </button>

      {open && (
     <div className="pm-fullscreen-overlay">
  <button
    className="pm-close-button"
    onClick={() => setOpen(false)}
    aria-label="Close modal"
  >
    ✕
  </button>

  <div className="pm-modal-shell">
    <div className="pm-modal-content">
      <DaChat />
      
    </div>
  </div>
</div>
      )}
    </div>
  );
}

