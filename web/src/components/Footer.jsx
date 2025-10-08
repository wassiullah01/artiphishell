import React from "react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p>© {new Date().getFullYear()} Artiphishell</p>
        </div>

        <nav className="footer-links" aria-label="Footer Navigation">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
          <a href="/pricing">Pricing</a>
        </nav>

        <div className="footer-socials">
          <a
            href="https://linkedin.com/company/artiphishell"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/artiphishell"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/artiphishell"
            target="_blank"
            rel="noopener noreferrer"
          >
            X (Twitter)
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
