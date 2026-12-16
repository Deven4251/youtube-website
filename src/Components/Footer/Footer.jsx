
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Brand */}

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            THE <span>OG</span> DEV.
          </a>

          <p>
            Learn to code. Build your future. A developer's journey starts with
            a single line of code.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              YT
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GH
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              IG
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              IN
            </a>
          </div>
        </div>

        {/* Quick Links */}

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#resources">Resources</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Learning */}

        <div className="footer-links">
          <h3>Explore</h3>

          <a
            href="https://docs.python.org/3/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Python Docs
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.hackerrank.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Practice Coding
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube Channel
          </a>
        </div>

        {/* Newsletter / CTA */}

        <div className="footer-cta">
          <h3>Keep Coding!</h3>

          <p>Stay curious, keep learning, and never stop building.</p>

          <a
            href="https://www.youtube.com/@ogdev_react"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-subscribe"
          >
            Subscribe on YouTube ↗
          </a>
        </div>
      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">
        <p>
          © {currentYear} <span>THE OG DEV</span>. All rights reserved.
        </p>

        <p>
          Made with <span className="footer-heart">♥</span> for developers.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
