export default function Contact() {
  const links = [
    {
      label: 'Email',
      value: 'sebbelarsson9601@gmail.com',
      href: 'mailto:sebbelarsson9601@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/sebastian-larsson-b45803246',
      href: 'https://www.linkedin.com/in/sebastian-larsson-b45803246/',
    },
    {
      label: 'GitHub',
      value: 'github.com/ManaInfectedRP',
      href: 'https://github.com/ManaInfectedRP',
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Contact</span>
          <h2 className="section__title">Hiring a full-stack developer?</h2>
          <p className="section__lead">
            I'm open to full-time developer roles. Email is the fastest way to reach
            me, and I'm happy to walk you through any of the projects above.
          </p>
          <div className="contact__cta">
            <a href="mailto:sebbelarsson9601@gmail.com" className="btn btn--primary">
              Email me
            </a>
            <a href="/Sebastian_Larsson_CV.pdf" className="btn btn--ghost" download>
              Download CV
            </a>
          </div>
        </div>

        <ul className="contact__list">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <span className="contact__label">{l.label}</span>
                <span className="contact__value">{l.value}</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
