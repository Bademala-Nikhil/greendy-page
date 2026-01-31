import { useState } from "react";
import "../styles/desktop.css";
import heroImg from "../images/heero-person.jpeg";
import ads from "../images/stats (1).jpeg";
import stats from "../images/stats (2).jpeg";
import graph from "../images/stats (3).jpeg";
import design from "../images/design.jpeg";
import social from "../images/social.jpeg";
import blog1 from "../images/D-blog (1).jpeg";
import blog2 from "../images/D-blog (2).jpeg";
import blog3 from "../images/D-blog (3).jpeg";
import add from "../images/add.jpeg";


export default function DesktopPage() {
    const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="desktop-page">


      {/* NAVBAR */}
      <header className="desktop-navbar">
        <div className="logo">LOGO</div>

        <nav className="nav-links">
          <a>Who we are</a>

          <div
            className="dropdown-wrapper"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <a className="active-link">What we do ▾</a>

            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-item">
                  <h4>Design</h4>
                  <p>Create & develop your brand</p>
                </div>
                <div className="dropdown-item">
                  <h4>Digital Advertising</h4>
                  <p>Grow your online visibility</p>
                </div>
                <div className="dropdown-item">
                  <h4>SEO</h4>
                  <p>Grow your website position</p>
                </div>
                <div className="dropdown-item">
                  <h4>Social Media</h4>
                  <p>We manage your social media</p>
                </div>
              </div>
            )}
          </div>

          <a>Reviews</a>
          <a>Blog</a>
        </nav>

        <button className="review-btn" onClick={() => setShowModal(true)}>
          Get your free website review →
        </button>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-text">
          <span className="green-label">Award winning company</span>
          <h1>
            Digital marketing <br />
            agency and design. We <br />
            grow your business <br />
            online
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Mauris imperdiet felis egestas augue.
          </p>
          <button className="primary-btn">Start a project</button>
        </div>

        <div className="hero-visual">
          <img src={heroImg} className="man-img" />

          <img src={graph} className="card card-graph" />
          <img src={stats} className="card card-stats" />
          <img src={ads} className="card card-ads" />
        </div>
      </section>

      {/* CTA MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="cta-modal">
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ✕
            </button>

            <h2>Get Your Free Website Checkup</h2>
            <p>
              Discover main benefits and issues of your website and
              how to fix them.
            </p>

            <form className="cta-form">
              <input placeholder="Full Name*" />
              <input placeholder="Email Address*" />
              <input placeholder="Phone Number" />
              <input placeholder="Website Url" />
              <textarea placeholder="Message..." />

              <button className="submit-btn">
                Get My Free Checkup
              </button>
            </form>
          </div>
        </div>
      )}




      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <span className="badge">Award winning company</span>
          <h1>
            Digital marketing agency <br />
            and design. We grow your <br />
            business online
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Mauris imperdiet felis egestas augue.
          </p>
          <button className="primary-btn">Start a project</button>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Hero" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <h2>The proofs is in the numbers</h2>

        <div className="stats-grid">
          <div><strong>+534%</strong><span>People Reached</span></div>
          <div><strong>+215%</strong><span>Client Boost</span></div>
          <div><strong>+801%</strong><span>Company Expansion</span></div>
          <div><strong>+379</strong><span>Website Launch</span></div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="services">
        <h2>What We Do</h2>
        <p className="sub">
          We are flexible and cope with multiple tasks to make you a leader in the market.
        </p>

        <div className="services-box">
          <div className="services-text">
            <h3>Good Design <br /> Increases Sales</h3>

            <ul>
              <li>Strategy and Research</li>
              <li>Development</li>
              <li>Strategy & visual design</li>
              <li>Conversion optimization</li>
            </ul>
          </div>

          <div className="services-image">
            <img src={design}/>
          </div>
        </div>
      </section>

      {/* GOOGLE ADS */}
      <section className="ads">
        <div>
          <h2>Get More Customers <br /> with Google Ads</h2>
          <ul>
            <li>Campaign development</li>
            <li>Campaign launch</li>
            <li>Optimization</li>
            <li>Measurement</li>
          </ul>
        </div>

        <img src={add} />
      </section>

      {/* SOCIAL */}
      <section className="social">
        <div>
          <h2>Grow Your Business <br /> with Social Media</h2>
          <ul>
            <li>Authentic storytelling</li>
            <li>Optimized ads</li>
            <li>Community Engagement</li>
            <li>Fostering Growth</li>
          </ul>
        </div>

        <img src={social} />
      </section>

      {/* BLOG */}
      <section className="blog">
        <h2>Why you need multiple <br /> marketing strategies</h2>

        <div className="blog-grid">
          <div className="blog-card">
            <img src={blog1} />
            <h4>Online marketing step by step</h4>
            <p>Lorem ipsum dolor sit amet...</p>
            <button>Read More →</button>
          </div>

          <div className="blog-card">
            <img src={blog2} />
            <h4>Online marketing step by step</h4>
            <p>Lorem ipsum dolor sit amet...</p>
            <button>Read More →</button>
          </div>

          <div className="blog-card">
            <img src={blog3} />
            <h4>Online marketing step by step</h4>
            <p>Lorem ipsum dolor sit amet...</p>
            <button>Read More →</button>
          </div>
        </div>
      </section>

                {/* TESTIMONIALS */}
        <section className="testimonials">
        <h2>What our client say</h2>
        <p className="sub">
            We are flexible and cope with multiple tasks to make you a leader in the market.
        </p>

        <div className="testimonial-grid">
            <div className="testimonial-card faded">
            <p>
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Etiam urna, tempor in penatibus.”
            </p>
            <div className="client">
                <span className="avatar"></span>
                <div>
                <strong>Client name</strong>
                <small>Post</small>
                </div>
            </div>
            </div>

            <div className="testimonial-card active">
            <p>
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Etiam urna, tempor in penatibus.”
            </p>
            <div className="client">
                <span className="avatar"></span>
                <div>
                <strong>Client name</strong>
                <small>Post</small>
                </div>
            </div>
            </div>

            <div className="testimonial-card faded">
            <p>
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Etiam urna, tempor in penatibus.”
            </p>
            <div className="client">
                <span className="avatar"></span>
                <div>
                <strong>Client name</strong>
                <small>Post</small>
                </div>
            </div>
            </div>
        </div>
        </section>


      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Stay update</h2>
        <p>Subscribe to our newsletter to receive our best daily, week and month offer.</p>

        <div className="newsletter-box">
          <input placeholder="email address" />
          <button>Subscribe</button>
        </div>
    </section>
    {/* FOOTER */}
    <footer className="footer">
    <div className="footer-grid">

        <div>
        <div className="footer-logo">LOGO</div>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Aenean sed vel non suspendisse.
        </p>
        </div>

        <div>
        <h4>Menu</h4>
        <span>Who we are</span>
        <span>What we do</span>
        <span>Reviews</span>
        <span>Blog</span>
        </div>

        <div>
        <h4>Contact</h4>
        <span className="green">+1 (875) 40 1027</span>
        <span className="green">Support@company.com</span>
        </div>

        <div className="socials">
        <span>📷</span>
        <span>📘</span>
        <span>🐦</span>
        </div>

    </div>

    <small>© Copyright 2021 Greendy All Right Reserve</small>
    </footer>


    </div>
  );
}
