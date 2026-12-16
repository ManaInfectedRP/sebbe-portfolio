import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Work' },
    { href: '#references', label: 'References' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand">
          <img
            src="/avatar.jpg"
            alt="Sebastian Larsson"
            className="nav__logo"
            width="34"
            height="34"
          />
          <span className="nav__name">Sebastian Larsson</span>
        </a>
        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/ManaInfectedRP"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="/Sebastian_Larsson_CV.pdf" className="nav__cta" download>
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
