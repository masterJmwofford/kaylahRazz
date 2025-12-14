import { useState } from "react";
import { X, Heart } from "lucide-react";
import Dashboard from "./Dashboard";

export default function ModalWithFavorite() {
  const [open, setOpen] = useState(false);
  const [favorite, setFavorite] = useState(false);

  return (
    <div>
      {/* Trigger Button */}
      <button className="btnClique"onClick={() => setOpen(true)}>Read More</button>

      {open && (
        <div className="modal-overlay">
          <div className="modal-container">
            {/* Header */}
            <div className="modal-header">
              <h2>View All Recent Articles </h2>
              <div className="modal-actions">
                <button
                  className={favorite ? "favorite active" : "favorite"}
                  onClick={() => setFavorite(!favorite)}
                  aria-label="Favorite"
                >
                  <Heart size={18} />
                </button>
                <button
                  className="close"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="modal-body">
              <Dashboard />
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
