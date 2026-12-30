
import { useState } from "react";
import "./Popups.css";

function Popups() {
  const [showInfo, setShowInfo] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const handleAlert = () => {
    window.alert("Welcome to Magnus Employee Management System!");
  };

  const handleConfirmation = () => {
    const result = window.confirm(
      "Are you sure you want to continue?"
    );

    setConfirmation(
      result ? "You confirmed the action." : "You cancelled the action."
    );
  };

  return (
    <div className="popups-page">
      <div className="popups-heading">
        <h2>Popups</h2>
        <p>Explore different popup types and interactive modal windows.</p>
      </div>

      <section className="popup-section">
        <h3>1. Alert Popup</h3>
        <p>Click the button to display a browser alert.</p>
        <button className="popup-btn" onClick={handleAlert}>
          Show Alert
        </button>
      </section>

      <section className="popup-section">
        <h3>2. Confirmation Popup</h3>
        <p>Choose OK or Cancel to confirm or cancel an action.</p>
        <button className="popup-btn" onClick={handleConfirmation}>
          Show Confirmation
        </button>

        {confirmation && (
          <p className="popup-feedback">{confirmation}</p>
        )}
      </section>

      <section className="popup-section">
        <h3>3. Information Popup</h3>
        <p>Click the button to show additional information.</p>
        <button
          className="popup-btn"
          onClick={() => setShowInfo((previous) => !previous)}
        >
          {showInfo ? "Hide Information" : "Show Information"}
        </button>

        {showInfo && (
          <div className="popup-info">
            <h4>About Magnus</h4>
            <p>
              Magnus is an Employee Management System that helps
              organizations manage employee records and information.
            </p>
          </div>
        )}
      </section>

      <section className="popup-section">
        <h3>4. Custom Modal Popup</h3>
        <p>Open a custom modal window with a close button.</p>
        <button
          className="popup-btn"
          onClick={() => setShowModal(true)}
        >
          Open Modal
        </button>
      </section>

      {showModal && (
        <div
          className="popup-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="popup-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="popup-modal-header">
              <h3 id="popup-modal-title">Magnus Information</h3>
              <button
                className="popup-close"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="popup-modal-body">
              <p>
                Welcome to Magnus Employee Management System!
              </p>
              <p>
                You can manage employee records, explore features,
                and perform different operations through this application.
              </p>
            </div>

            <div className="popup-modal-footer">
              <button
                className="popup-btn"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Popups;
