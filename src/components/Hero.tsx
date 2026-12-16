const proof = [
  { value: '25+', label: 'tools in Vanirix Orbital Command' },
  { value: '95', label: 'automated tests in my .NET escape room platform' },
  { value: '2', label: 'internship periods at Podmanager.AI' },
  { value: 'VG', label: 'highest grade in every course, YH Software Dev & AI' },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">Hi, I'm Sebastian Larsson</p>
          <h1 className="hero__title">
            Full-Stack Developer
            <span className="hero__accent"> building with .NET, React &amp; AI</span>
          </h1>
          <p className="hero__sub">
            I design and ship complete, tested applications: data model, API, UI,
            deployment and LLM features. Based in Halmstad, Sweden, and open to
            full-time developer roles.
          </p>
          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              See featured work
            </a>
            <a href="/Sebastian_Larsson_CV.pdf" className="btn btn--ghost" download>
              Download CV
            </a>
            <a href="#contact" className="btn btn--link">
              Get in touch →
            </a>
          </div>
        </div>

        <div className="hero__portrait">
          <div className="hero__portrait-frame">
            <img
              src="/portrait.jpg"
              alt="Portrait of Sebastian Larsson"
              width="600"
              height="800"
            />
          </div>
          <div className="hero__portrait-glow" aria-hidden="true"></div>
        </div>
      </div>

      <div className="container">
        <ul className="hero__proof">
          {proof.map((p) => (
            <li key={p.label}>
              <strong>{p.value}</strong>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
