import "../styles/mobile.css";

export default function MobileCheckupPopup({ onClose }) {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <button className="popup-close" onClick={onClose}>✕</button>

        <h2>Get Your Free Website Checkup</h2>

        <p className="popup-desc">
          Discover main benefits and issues of your website and how to fix them.
        </p>

        <div className="form-grid">
          <input placeholder="Full Name*" />
          <input placeholder="Email Address*" />
          <input placeholder="Phone Number" />
          <input placeholder="Website Url" />
          <textarea placeholder="Message..." />
        </div>

        <button className="primary-btn full">
          Get My Free Checkup
        </button>
      </div>
    </div>
  );
}
