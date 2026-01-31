import "../styles/mobile.css";
import heroImg from "../images/heero-person.jpeg";
import atlassianImg from "../images/atlassian.jpeg";
import audiImg from "../images/audi.jpeg";
import blog from "../images/blog-1.jpeg";
import logo from "../images/logo.jpeg";

export default function MobileDark({onMenu}) {
  return (
    <section className="mobile-page mobile dark">
      {/* ================= HEADER ================= */}
      <header className="mobile-header">
        <img src="" alt="logo" className="logo" />
        <span className="menu-icon" onClick={onMenu}>☰</span>
      </header>

      {/* ================= HERO ================= */}
      <p className="badge">Award winning company</p>

      <div className="hero">
        <h1 className="hero-title">
          Digital marketing agency <br />
          and design. We grow your <br />
          business online
        </h1>

        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Mauris imperdiet felis egestas augue.
        </p>

        <button className="primary-btn">Start a project</button>
      </div>

      {/* ================= HERO IMAGE ================= */}
      <div className="hero-image">
        <img src={heroImg} alt="hero" />
      </div>

      {/* ================= BRANDS ================= */}
      <div className="brands">
        <img src={atlassianImg} alt="Atlassian" />
        <img src={audiImg} alt="Audi" />
      </div>

      {/* ================= ABOUT ================= */}
      <section className="section">
        <p className="section-label">Who we are</p>
        <h2>Top #1 marketing agency in the world</h2>
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Mauris imperdiet felis egestas augue.
        </p>
        <button className="secondary-btn">Get in Touch</button>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="features">
        {[
          [
            "We are commerce first",
            "We are improving businesses based on our vast experience."
          ],
          [
            "Our focus is on growth",
            "Our main goal is to make your online store better every day."
          ],
          [
            "Transparency",
            "You can follow all our steps due to strategy and be a part of changes."
          ],
          [
            "We’re experts",
            "The team of experts includes business owners and advisors."
          ]
        ].map((item, i) => (
          <div key={i} className="feature-card">
            <span className="icon">✓</span>
            <h4>{item[0]}</h4>
            <p>{item[1]}</p>
          </div>
        ))}
      </section>

      {/* ================= STATS ================= */}
      <section className="stats">
        <h3>The proofs is in the numbers</h3>
        <ul>
          <li>
            <strong>+534%</strong>
            <span>People Reached</span>
          </li>
          <li>
            <strong>+215%</strong>
            <span>Client Boost</span>
          </li>
          <li>
            <strong>+801%</strong>
            <span>Website Launch</span>
          </li>
        </ul>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section services">
        <h2>What We Do</h2>

        {[
          "Strategy and Research",
          "Development",
          "Strategy & visual design",
          "Conversion optimization"
        ].map((service, i) => (
          <div key={i} className="service-card">
            <span className="icon">✓</span>
            <p>{service}</p>
          </div>
        ))}
      </section>

      {/* ================= BLOG ================= */}
      <section className="blog">
        <h2>Why you need multiple marketing strategies</h2>

        <div className="blog-card">
          <img src={blog} alt="blog" />
          <span>Marketing</span>
          <h4>Online marketing step by step</h4>
          <button className="secondary-btn">Read More →</button>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="testimonial">
        <h2>What our client say</h2>

        <div className="testimonial-card">
          <p>
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Etiam urna, tempor in penatibus.”
          </p>
          <span>Client name</span>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section className="newsletter">
        <h3>Stay update</h3>
        <p>
          Subscribe to our newsletter to receive our best daily offers
        </p>

        <div className="newsletter-box">
          <input type="email" placeholder="Email address" />
          <button>Subscribe</button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <img src={logo} alt="logo" />

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="footer-menu">
          <span>Who we are</span>
          <span>What we do</span>
          <span>Reviews</span>
          <span>Blog</span>
        </div>

        <div className="footer-contact">
          <p>+1 (875) 40 1027</p>
          <p>Support@company.com</p>
        </div>

        <small>© 2021 Greendy. All Rights Reserved</small>
      </footer>
    </section>
  );
}
