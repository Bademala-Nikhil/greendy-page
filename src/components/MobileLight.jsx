export default function MobileLight({ onMenu }) {
  return (
    <section className="mobile light">
      <header className="mobile-header">
        <img src="/images/logo.svg" alt="logo" />
        <span className="menu-icon" onClick={onMenu}>☰</span>
      </header>

      <p className="badge">Award winning company</p>

      <h1>
        Digital marketing agency <br />
        and design. We grow your <br />
        business online
      </h1>

      <p className="description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Mauris imperdiet felis egestas augue.
      </p>

      <button className="primary-btn">Start a project</button>
    </section>
  );
}
