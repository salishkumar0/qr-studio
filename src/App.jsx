
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import DocumentUpload from "./components/DocumentUpload";

import {
  QrCode,
  Link,
  Type,
  Wifi,
  Mail,
  Phone,
  Contact,
  FileText,
  Download,
  Copy,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Zap,
  Palette,
  ArrowUpRight,
  Check,
} from "lucide-react";

import "./App.css";

const modes = [
  { id: "url", label: "Website", icon: Link },
  { id: "text", label: "Text", icon: Type },
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "email", label: "Email", icon: Mail },
  { id: "phone", label: "Phone", icon: Phone },
  { id: "contact", label: "Contact", icon: Contact },
  { id: "document", label: "Document", icon: FileText },
];

export default function App() {
  const [mode, setMode] = useState("url");

  const [content, setContent] = useState("https://example.com");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactCompany, setContactCompany] = useState("");

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [qrColor, setQrColor] = useState("#7c5cff");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(240);

  const [logo, setLogo] = useState(null);
  const [uploadedDocument, setUploadedDocument] = useState(null);
  const [copied, setCopied] = useState(false);

  // Generate QR data according to selected mode
  const getQRValue = () => {
    if (mode === "wifi") {
      return `WIFI:T:${security};S:${ssid};P:${security === "nopass" ? "" : password};;`;
    }

    if (mode === "email") {
      return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }

    if (mode === "phone") {
      return `tel:${phone.trim()}`;
    }

    if (mode === "document") {
      return uploadedDocument?.url || "";
    }

    if (mode === "contact") {
      return `BEGIN:VCARD
VERSION:3.0
FN:${contactName}
TEL:${contactPhone}
EMAIL:${contactEmail}
ORG:${contactCompany}
END:VCARD`;
    }

    return content;
  };

  const qrValue = getQRValue();

  // Validate selected input
  const isValid =
    mode === "wifi"
      ? ssid.trim().length > 0 &&
      (security === "nopass" || password.trim().length > 0)

      : mode === "email"
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

        : mode === "phone"
          ? phone.trim().length > 0

          : mode === "contact"
            ? contactName.trim().length > 0

            : mode === "document"
              ? !!uploadedDocument?.url

              : content.trim().length > 0;

  // Download QR as SVG
  const downloadQR = () => {
    const svg = document.getElementById("qr-code");
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const blob = new Blob([source], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const linkElement = document.createElement("a");

    linkElement.href = url;
    linkElement.download = "qr-studio-code.svg";
    linkElement.click();

    URL.revokeObjectURL(url);
  };

  // Copy QR data
  const copyContent = async () => {
    try {
      await navigator.clipboard.writeText(qrValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      alert("Unable to copy. Please try again.");
    }
  };

  // Reset all inputs
  const resetForm = () => {
    setContent("");
    setSsid("");
    setPassword("");
    setEmail("");
    setPhone("");

    setSubject("");
    setMessage("");

    setContactName("");
    setContactPhone("");
    setContactEmail("");
    setContactCompany("");

    setSecurity("WPA");
    setUploadedDocument(null);
    setLogo(null);
    setCopied(false);
  };

  return (
    <div className="app-shell">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <nav className="navbar">

        <a href="#home" className="brand">
          <span className="brand-icon">
            <QrCode size={23} />
          </span>

          <span>
            QR<span className="brand-accent">STUDIO</span>
          </span>
        </a>

        <div className="nav-center">
          <span className="nav-dot" />
          FUTURE OF CONNECTION
        </div>

        <a href="#generator" className="nav-link">
          Create QR <ArrowUpRight size={16} />
        </a>

      </nav>

      <main id="home">

        <section className="hero">

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={14} />
            YOUR DIGITAL CONNECTION HUB
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Turn anything into
            <br />
            <span className="gradient-text">
              a connection.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Create beautiful, customizable QR codes in seconds.
            <br />
            Simple input. Instant connection.
          </motion.p>

          <div className="hero-stats">
            <div><Zap size={16} /> Instant generation</div>
            <div><ShieldCheck size={16} /> No account needed</div>
            <div><Sparkles size={16} /> Free to create</div>
          </div>

        </section>

        <section className="generator-section" id="generator">

          <div className="section-heading">

            <div>
              <span className="eyebrow">CREATE SOMETHING</span>
              <h2>Your QR workspace<span>.</span></h2>
            </div>

            <span className="live-status">
              <span /> LIVE GENERATOR
            </span>

          </div>

          <div className="workspace">

            {/* LEFT PANEL */}

            <motion.div
              className="glass-panel editor-panel"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
            >

              <div className="panel-heading">

                <div className="panel-icon">
                  <QrCode size={19} />
                </div>

                <div>
                  <h3>QR Configuration</h3>
                  <p>Choose what you want to share</p>
                </div>

              </div>

              {/* QR MODES */}

              <div className="mode-grid">

                {modes.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      className={`mode-button ${mode === item.id ? "active" : ""
                        }`}
                      onClick={() => setMode(item.id)}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

              </div>

              {/* INPUT AREA */}

              <AnimatePresence mode="wait">

                <motion.div
                  key={mode}
                  className="input-area"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >

                  {/* WEBSITE */}

                  {mode === "url" && (
                    <>
                      <label>WEBSITE URL</label>

                      <input
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="https://yourwebsite.com"
                      />

                      <p className="field-hint">
                        Enter the website you want to share.
                      </p>
                    </>
                  )}

                  {/* TEXT */}

                  {mode === "text" && (
                    <>
                      <label>YOUR MESSAGE</label>

                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write something..."
                        rows={5}
                      />

                      <p className="field-hint">
                        Any text can become a QR code.
                      </p>
                    </>
                  )}

                  {/* WIFI */}

                  {mode === "wifi" && (
                    <>
                      <label>NETWORK NAME (SSID)</label>

                      <input
                        value={ssid}
                        onChange={(e) => setSsid(e.target.value)}
                        placeholder="Your Wi-Fi name"
                      />

                      <label className="second-label">
                        PASSWORD
                      </label>

                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Wi-Fi password"
                        disabled={security === "nopass"}
                      />

                      <label className="second-label">
                        SECURITY
                      </label>

                      <select
                        value={security}
                        onChange={(e) => setSecurity(e.target.value)}
                      >
                        <option value="WPA">WPA / WPA2</option>
                        <option value="WEP">WEP</option>
                        <option value="nopass">No password</option>
                      </select>
                    </>
                  )}

                  {/* EMAIL */}

                  {mode === "email" && (
                    <>
                      <label>EMAIL ADDRESS</label>

                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hello@example.com"
                      />

                      <label className="second-label">
                        SUBJECT
                      </label>

                      <input
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Email subject"
                      />

                      <label className="second-label">
                        MESSAGE
                      </label>

                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Your message..."
                        rows={3}
                      />
                    </>
                  )}

                  {/* PHONE */}

                  {mode === "phone" && (
                    <>
                      <label>PHONE NUMBER</label>

                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                      />

                      <p className="field-hint">
                        Enter the number you want people to call.
                      </p>
                    </>
                  )}

                  {/* CONTACT */}

                  {mode === "contact" && (
                    <>
                      <label>FULL NAME *</label>

                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Enter full name"
                      />

                      <label className="second-label">
                        PHONE NUMBER
                      </label>

                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                      />

                      <label className="second-label">
                        EMAIL ADDRESS
                      </label>

                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="hello@example.com"
                      />

                      <label className="second-label">
                        COMPANY
                      </label>

                      <input
                        type="text"
                        value={contactCompany}
                        onChange={(e) => setContactCompany(e.target.value)}
                        placeholder="Company name"
                      />

                      <p className="field-hint">
                        Create a digital contact card that people can scan and save.
                      </p>
                    </>
                  )}

                  {/* DOCUMENT UPLOAD */}

                  {mode === "document" && (
                    <DocumentUpload
                      onUploadComplete={(document) => {
                        setUploadedDocument(document);
                      }}
                    />
                  )}

                </motion.div>

              </AnimatePresence>

              <div className="panel-divider" />

              {/* APPEARANCE */}

              <div className="custom-heading">

                <div>
                  <Palette size={18} />
                  <h3>Appearance</h3>
                </div>

                <span>MAKE IT YOURS</span>

              </div>

              <div className="color-settings">

                <div className="color-control">

                  <label>QR COLOR</label>

                  <div className="color-picker">

                    <input
                      type="color"
                      value={qrColor}
                      onChange={(e) => setQrColor(e.target.value)}
                    />

                    <span>{qrColor.toUpperCase()}</span>

                  </div>

                </div>

                <div className="color-control">

                  <label>BACKGROUND</label>

                  <div className="color-picker">

                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                    />

                    <span>{bgColor.toUpperCase()}</span>

                  </div>

                </div>

              </div>

              {/* LOGO UPLOAD */}

              <div className="logo-upload-section">

                <label>UPLOAD YOUR LOGO</label>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      const reader = new FileReader();

                      reader.onload = () => {
                        setLogo(reader.result);
                      };

                      reader.readAsDataURL(file);
                    }
                  }}
                />

                {logo && (
                  <div className="logo-preview">

                    <img
                      src={logo}
                      alt="Uploaded logo"
                      width="55"
                    />

                    <button
                      type="button"
                      onClick={() => setLogo(null)}
                    >
                      Remove Logo
                    </button>

                  </div>
                )}

              </div>

              {/* QR SIZE */}

              <div className="size-control">

                <div>
                  <label>QR SIZE</label>
                  <span>{size} × {size}px</span>
                </div>

                <input
                  type="range"
                  min="160"
                  max="320"
                  step="20"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />

              </div>

              <button
                className="reset-button"
                onClick={resetForm}
              >
                <RefreshCw size={15} />
                Reset configuration
              </button>

            </motion.div>

            {/* RIGHT PANEL */}

            <motion.div
              className="glass-panel preview-panel"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >

              <div className="preview-top">

                <div>
                  <span className="eyebrow">YOUR CREATION</span>
                  <h3>QR Preview</h3>
                </div>

                <span className="preview-live">
                  <span /> LIVE
                </span>

              </div>

              {/* QR PREVIEW */}

              <div className="qr-stage">

                <div className="qr-glow" />

                <motion.div
                  className="qr-card"
                  key={qrValue + qrColor + bgColor + size}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                >

                  {isValid ? (

                    <QRCodeSVG
                      id="qr-code"
                      value={qrValue}
                      size={size}
                      fgColor={qrColor}
                      bgColor={bgColor}
                      level="H"
                      includeMargin
                    />

                  ) : (

                    <div className="empty-qr">
                      <QrCode size={65} />
                      <span>Your QR will appear here</span>
                    </div>

                  )}

                </motion.div>

                <div className="scan-label">
                  <span /> READY TO SCAN
                </div>

              </div>

              <div className="preview-description">

                <h4>Your code. Your identity.</h4>

                <p>
                  Scan it with any smartphone camera to access your content.
                </p>

              </div>

              {/* ACTION BUTTONS */}

              <div className="preview-actions">

                <button
                  className="download-button"
                  onClick={downloadQR}
                  disabled={!isValid}
                >
                  <Download size={17} />
                  Download SVG
                </button>

                <button
                  className="copy-button"
                  onClick={copyContent}
                  disabled={!isValid}
                >
                  {copied ? (
                    <Check size={17} />
                  ) : (
                    <Copy size={17} />
                  )}

                  {copied ? "Copied!" : "Copy data"}
                </button>

              </div>

              <div className="privacy-note">

                <ShieldCheck size={16} />

                <span>
                  Your QR is generated locally in your browser.
                </span>

              </div>

            </motion.div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="brand footer-brand">

          <span className="brand-icon">
            <QrCode size={20} />
          </span>

          <span>
            QR<span className="brand-accent">STUDIO</span>
          </span>

        </a>

        <p>Designed to connect. Built to simplify.</p>

        <span className="footer-credit">
          CRAFTED WITH <span>♥</span>
        </span>

      </footer>

    </div>
  );
}
