
import { useState } from "react";
import "./Tooltips.css";

function Tooltips() {
  const [showClickTooltip, setShowClickTooltip] = useState(false);

  return (
    <div className="tooltips-page">
      <div className="tooltips-heading">
        <h2>Tooltips</h2>
        <p>
          Tooltips display additional information when users hover over
          or click an element.
        </p>
      </div>

      <div className="tooltip-section">
        <h3>1. Hover Tooltips</h3>
        <p>Move your mouse over each button to view the tooltip.</p>

        <div className="tooltip-examples">
          <div className="tooltip-wrapper tooltip-top">
            <button className="tooltip-button">Top Tooltip</button>
            <span className="tooltip-text">This tooltip appears on top.</span>
          </div>

          <div className="tooltip-wrapper tooltip-bottom">
            <button className="tooltip-button">Bottom Tooltip</button>
            <span className="tooltip-text">
              This tooltip appears at the bottom.
            </span>
          </div>

          <div className="tooltip-wrapper tooltip-left">
            <button className="tooltip-button">Left Tooltip</button>
            <span className="tooltip-text">
              This tooltip appears on the left.
            </span>
          </div>

          <div className="tooltip-wrapper tooltip-right">
            <button className="tooltip-button">Right Tooltip</button>
            <span className="tooltip-text">
              This tooltip appears on the right.
            </span>
          </div>
        </div>
      </div>

      <div className="tooltip-section">
        <h3>2. Click Tooltip</h3>
        <p>Click the button to show or hide additional information.</p>

        <div className="click-tooltip-container">
          <button
            className="tooltip-button"
            onClick={() => setShowClickTooltip((previous) => !previous)}
          >
            {showClickTooltip ? "Hide Information" : "Show Information"}
          </button>

          {showClickTooltip && (
            <div className="click-tooltip-message">
              Magnus helps organizations manage employee information
              and employee activities efficiently.
            </div>
          )}
        </div>
      </div>

      <div className="tooltip-section">
        <h3>3. Information Tooltips</h3>
        <p>Hover over the information icons to learn more.</p>

        <div className="info-tooltip-list">
          <div className="info-tooltip-item">
            Employee Name
            <span className="info-icon-wrapper">
              <span className="info-icon">i</span>
              <span className="info-tooltip-text">
                Enter the employee's full name.
              </span>
            </span>
          </div>

          <div className="info-tooltip-item">
            Email Address
            <span className="info-icon-wrapper">
              <span className="info-icon">i</span>
              <span className="info-tooltip-text">
                Enter a valid email address.
              </span>
            </span>
          </div>

          <div className="info-tooltip-item">
            Mobile Number
            <span className="info-icon-wrapper">
              <span className="info-icon">i</span>
              <span className="info-tooltip-text">
                Enter the employee's contact number.
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tooltips;
