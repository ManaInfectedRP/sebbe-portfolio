export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Sebastian Larsson. Built with React + Vite.</p>
        <a
          href="https://github.com/sponsors/ManaInfectedRP"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--ghost footer__sponsor"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 13.7S1.8 10.2 1.8 5.9A3.3 3.3 0 0 1 8 4.3a3.3 3.3 0 0 1 6.2 1.6C14.2 10.2 8 13.7 8 13.7Z" />
          </svg>
          Sponsor me on GitHub
        </a>
        <a href="#top" className="footer__top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
