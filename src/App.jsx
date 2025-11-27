import React, { useState } from "react";
import {
CheckCircle,
XCircle,
Upload,
Loader2,
Github,
Linkedin,
Instagram,
} from "lucide-react";
import "./App.css";

// 🔒 API Config
const API_KEY = "AIzaSyAqUI_XtZxudiFoIx0Elc9_5M74V9pm-EM";
const MODEL_NAME = "gemini-2.5-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

// 🧠 Prompt Setup
const SYSTEM_PROMPT = `You are an advanced Deepfake Scan AI system. Detect manipulation signs, artifacts, visual inconsistencies, and classify images as Real or Fake with confidence.`;
const USER_PROMPT = `Detect deepfake artifacts: lighting noise, eye irregularities, face warping, skin textures. Return ONLY JSON: { "label": "Real/Fake", "confidence": number }`;

const App = () => {
// ---------- State ----------
const [imagePreview, setImagePreview] = useState(null);
const [base64Image, setBase64Image] = useState(null);
const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null);
const [error, setError] = useState("");

// ---------- Handlers ----------
const handleImageUpload = (e) => {
const file = e.target.files?.[0];
if (!file) return;

```
const reader = new FileReader();
reader.onloadend = () => {
  const base64 = reader.result.split(",")[1];
  setBase64Image(base64);
  setImagePreview(reader.result);
  setError("");
  setResult(null);
};
reader.readAsDataURL(file);
```

};

const handleSubmit = async () => {
if (!base64Image) {
setError("Please upload an image first.");
return;
}

````
setLoading(true);
setError("");
setResult(null);

try {
  const payload = {
    contents: [
      {
        parts: [
          { text: USER_PROMPT },
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
        ],
      },
    ],
    systemInstruction: {
      parts: [{ text: SYSTEM_PROMPT }],
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          label: { type: "STRING" },
          confidence: { type: "NUMBER" },
        },
      },
    },
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(data.error?.message || response.statusText);
  }

  const outputText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const cleaned = outputText.replace(/```json/g, "").replace(/```/g, "").trim();
  const parsed = JSON.parse(cleaned);
  setResult(parsed);
} catch (err) {
  setError("Detection failed: " + err.message);
}

setLoading(false);
````

};

// ---------- Result Styling ----------
const isFake = result?.label?.toLowerCase() === "fake";
const resultBg = isFake ? "rgba(255, 0, 0, 0.12)" : "rgba(0, 180, 70, 0.12)";
const resultColor = isFake ? "#ff2d2d" : "#00b851";

// ---------- JSX ----------
return (
<> <div className="wrapper">
{/* Header */} <h1 className="title">
DeepfakeScanAI <span>β</span> </h1> <p className="subtitle">AI-powered Deepfake Image Detection</p>


    <div className="grid">
      {/* LEFT SIDE - Upload */}
      <div className="left-card">
        <h2 className="section-title">Upload Image</h2>
        <div className="upload-box">
          <input
            type="file"
            accept="image/jpeg, image/png"
            id="fileInput"
            style={{ display: "none" }}
            onChange={handleImageUpload}
          />
          <label htmlFor="fileInput" className="upload-btn">
            <Upload size={18} /> {imagePreview ? "Change Image" : "Select Image"}
          </label>
          {imagePreview && (
            <img src={imagePreview} className="preview" alt="uploaded" />
          )}
        </div>

        <button
          className="scan-btn"
          onClick={handleSubmit}
          disabled={loading || !imagePreview}
        >
          {loading ? (
            <>
              <Loader2 className="spin" /> Scanning...
            </>
          ) : (
            "Scan Now"
          )}
        </button>

        {error && <p className="error">{error}</p>}
      </div>

      {/* RIGHT SIDE - Results */}
      <div className="right-card">
        <h2 className="section-title">Scan Result</h2>
        <div
          className="result-box"
          style={{ background: result ? resultBg : "#f5f5f5" }}
        >
          {loading ? (
            <p className="gray">Analyzing image...</p>
          ) : result ? (
            <div className="result-content">
              {isFake ? (
                <XCircle size={42} color={resultColor} />
              ) : (
                <CheckCircle size={42} color={resultColor} />
              )}
              <div>
                <p className="result-label" style={{ color: resultColor }}>
                  {result.label.toUpperCase()}
                </p>
                <p className="confidence">
                  Confidence: {(result.confidence * 100).toFixed(2)}%
                </p>
              </div>
            </div>
          ) : (
            <p className="gray">Upload an image to scan.</p>
          )}
        </div>
      </div>
    </div>
  </div>

  {/* Footer */}
  <footer className="footer">
    <div className="footer-inner">
      {/* Left */}
      <div className="footer-left">
        <h3>DeepfakeScanAI</h3>
        <p>AI-powered tool to detect deepfake images.</p>
        <p>
          © 2025 DeepfakeScanAI — <strong>Muzamil Kehar</strong>
        </p>
        <p>Version: v1.0.0</p>
      </div>

      {/* Center - Social Links */}
      <div className="footer-center">
        <h4>Links</h4>
        <div className="footer-links social-links">
          <a
            href="https://github.com/muzamilkehar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="icon" />
          </a>
          <a
            href="https://www.linkedin.com/in/muzamil-kehar-800aa92b6/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="icon" />
          </a>
          <a
            href="https://github.com/muzamilkehar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="icon" />
          </a>
        </div>
      </div>

      {/* Right - Legal */}
      <div className="footer-right">
        <h4>Legal</h4>
        <div className="footer-links legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        <p>
          Contact: <strong>muzamilalikehar2004@gmail.com</strong>
        </p>
      </div>
    </div>
  </footer>
</>
);
};

export default App;
