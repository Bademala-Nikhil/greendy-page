import { useState } from "react";
import "../styles/dropdown.css";

export default function MobileDropdown({ onOpenPopup, onClose }) {
  const [openServices, setOpenServices] = useState(false);

  return (
    <section className="mobile-dropdown">
      {/* HEADER */}
      <header className="dropdown-header">
        <img src="" alt="logo" />
        <span className="close" onClick={onClose}>✕</span>
      </header>

      {/* MENU */}
      <nav className="dropdown-nav">
        <a>Who we are</a>

        <div
          className="dropdown-parent"
          onClick={() => setOpenServices(!openServices)}
        >
          What we do <span>▾</span>
        </div>

        {openServices && (
          <div className="dropdown-services">
            <div>
              <h4>Design</h4>
              <p>Create & develop your brand</p>
            </div>
            <div>
              <h4>Digital Advertising</h4>
              <p>We grow your online visibility</p>
            </div>
            <div>
              <h4>SEO</h4>
              <p>We grow your website position</p>
            </div>
            <div>
              <h4>Social Media</h4>
              <p>We manage your social media</p>
            </div>
          </div>
        )}

        <a>Reviews</a>
        <a>Blog</a>
      </nav>

      {/* CTA BUTTON */}
      <button
        className="review-btn"
        onClick={() => {
          onOpenPopup();
          onClose();
        }}
      >
        Get your free website review →
      </button>
      
    </section>
  );
}
