
import { ArrowUp } from "lucide-react";
import { NavLink } from "react-router-dom";
import { GithubIcon, LinkedinIcon } from "../SocialIcons";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">
          <NavLink to="/" className="footer-logo">
            RD<span>.</span>
          </NavLink>

          <p className="footer-credit">
            Designed & Developed by <strong>Ritwik Dubey</strong>
          </p>

          <div className="footer-socials">

            <a
              href="https://github.com/ritwik-dubey23"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="footer-social-link"
            >
              <GithubIcon size={26} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="footer-social-link"
            >
              <LinkedinIcon size={26} />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              className="footer-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <ArrowUp size={22} />
            </button>

          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>
            © {currentYear} <strong>Ritwik Dubey</strong>.
            All Rights Reserved.
          </p>

          <p className="footer-built">
            Designed with <span>♥</span> & Built with React
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
