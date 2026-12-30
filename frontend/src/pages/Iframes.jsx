
import { useState } from "react";
import "./Iframes.css";

function Iframes() {
  const [activeTab, setActiveTab] = useState("sample");
  const [url, setUrl] = useState("https://example.com");

  const sampleContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #eaf0f8;
            color: #263b63;
            padding: 30px;
            text-align: center;
          }
          h2 { color: #263b63; }
          p { line-height: 1.6; }
        </style>
      </head>
      <body>
        <h2>Welcome to Magnus</h2>
        <p>This content is displayed inside an iframe.</p>
        <p>An iframe allows one webpage to be displayed inside another webpage.</p>
      </body>
    </html>
  `;

  const loadWebsite = (event) => {
    event.preventDefault();

    try {
      const parsedUrl = new URL(url);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        alert("Please enter a valid HTTP or HTTPS URL.");
        return;
      }

      setUrl(parsedUrl.href);
      setActiveTab("website");
    } catch {
      alert("Please enter a valid website URL.");
    }
  };

  return (
    <div className="iframes-page">
      <h2>iFrames</h2>

      <p className="iframes-description">
        An iframe is used to display another webpage inside the current webpage.
      </p>

      <div className="iframe-tabs">
        <button
          className={activeTab === "sample" ? "active" : ""}
          onClick={() => setActiveTab("sample")}
        >
          Sample Content
        </button>

        <button
          className={activeTab === "website" ? "active" : ""}
          onClick={() => setActiveTab("website")}
        >
          Website Preview
        </button>
      </div>

      {activeTab === "sample" && (
        <section className="iframe-section">
          <h3>Sample iFrame</h3>

          <iframe
            title="Magnus sample content"
            srcDoc={sampleContent}
            className="iframe-display"
          />
        </section>
      )}

      {activeTab === "website" && (
        <section className="iframe-section">
          <h3>Website Preview</h3>

          <form className="iframe-url-form" onSubmit={loadWebsite}>
            <input
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="Enter website URL"
              required
            />

            <button type="submit">Load Website</button>
          </form>

          <iframe
            title="External website preview"
            src={url}
            className="iframe-display"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="strict-origin-when-cross-origin"
          />

          <p className="iframe-note">
            Note: Some websites do not allow themselves to be displayed inside
            an iframe. This depends on the website's security settings.
          </p>
        </section>
      )}
    </div>
  );
}

export default Iframes;
