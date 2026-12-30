
import { useState } from "react";
import "./CSSProperties.css";

function CSSProperties() {
  const initialSettings = {
    backgroundColor: "#eaf0f8",
    color: "#263b63",
    fontSize: 18,
    fontFamily: "Arial",
    borderRadius: 10,
    padding: 25,
    textAlign: "center"
  };

  const [settings, setSettings] = useState(initialSettings);

  const updateSetting = (property, value) => {
    setSettings((previous) => ({
      ...previous,
      [property]: value
    }));
  };

  const resetSettings = () => {
    setSettings(initialSettings);
  };

  return (
    <div className="css-properties-page">
      <h2>CSS Properties</h2>

      <p className="css-properties-description">
        Change CSS properties using the controls below and see the result.
      </p>

      <div className="css-properties-layout">

        {/* Controls */}
        <section className="css-controls">

          <h3>CSS Controls</h3>

          <div className="css-control-group">
            <label>Background Color</label>
            <input
              type="color"
              value={settings.backgroundColor}
              onChange={(e) =>
                updateSetting("backgroundColor", e.target.value)
              }
            />
          </div>

          <div className="css-control-group">
            <label>Text Color</label>
            <input
              type="color"
              value={settings.color}
              onChange={(e) =>
                updateSetting("color", e.target.value)
              }
            />
          </div>

          <div className="css-control-group">
            <label>Font Size: {settings.fontSize}px</label>
            <input
              type="range"
              min="12"
              max="36"
              value={settings.fontSize}
              onChange={(e) =>
                updateSetting("fontSize", Number(e.target.value))
              }
            />
          </div>

          <div className="css-control-group">
            <label>Font Family</label>
            <select
              value={settings.fontFamily}
              onChange={(e) =>
                updateSetting("fontFamily", e.target.value)
              }
            >
              <option value="Arial">Arial</option>
              <option value="Georgia">Georgia</option>
              <option value="Verdana">Verdana</option>
              <option value="Courier New">Courier New</option>
              <option value="Times New Roman">Times New Roman</option>
            </select>
          </div>

          <div className="css-control-group">
            <label>Border Radius: {settings.borderRadius}px</label>
            <input
              type="range"
              min="0"
              max="50"
              value={settings.borderRadius}
              onChange={(e) =>
                updateSetting("borderRadius", Number(e.target.value))
              }
            />
          </div>

          <div className="css-control-group">
            <label>Padding: {settings.padding}px</label>
            <input
              type="range"
              min="10"
              max="60"
              value={settings.padding}
              onChange={(e) =>
                updateSetting("padding", Number(e.target.value))
              }
            />
          </div>

          <div className="css-control-group">
            <label>Text Alignment</label>
            <select
              value={settings.textAlign}
              onChange={(e) =>
                updateSetting("textAlign", e.target.value)
              }
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>

          <button
            className="css-reset-btn"
            onClick={resetSettings}
          >
            Reset Properties
          </button>

        </section>

        {/* Preview */}
        <section className="css-preview-section">

          <h3>Live Preview</h3>

          <div
            className="css-live-preview"
            style={{
              backgroundColor: settings.backgroundColor,
              color: settings.color,
              fontSize: `${settings.fontSize}px`,
              fontFamily: settings.fontFamily,
              borderRadius: `${settings.borderRadius}px`,
              padding: `${settings.padding}px`,
              textAlign: settings.textAlign
            }}
          >
            <h2>MAGNUS</h2>

            <p>Employee Management System</p>

            <p>
              This is a live preview of CSS properties.
              Change the controls to see how the appearance changes.
            </p>

            <button
              style={{
                backgroundColor: settings.color,
                color: "#ffffff",
                border: "none",
                padding: "10px 18px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Sample Button
            </button>
          </div>

          <div className="css-current-values">
            <h3>Current CSS Values</h3>

            <p>Background: {settings.backgroundColor}</p>
            <p>Text Color: {settings.color}</p>
            <p>Font Size: {settings.fontSize}px</p>
            <p>Font Family: {settings.fontFamily}</p>
            <p>Border Radius: {settings.borderRadius}px</p>
            <p>Padding: {settings.padding}px</p>
            <p>Text Alignment: {settings.textAlign}</p>
          </div>

        </section>

      </div>
    </div>
  );
}

export default CSSProperties;
