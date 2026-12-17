
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [darkMode]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Skills", to: "/skills" },
    { name: "Projects", to: "/projects" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <motion.header
      className="navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* LOGO */}
   {/* LOGO */}
<NavLink to="/" className="nav-logo" onClick={closeMenu}>
  <div className="nav-brand">
    <span className="nav-brand-name">RITWIK DUBEY</span>
    <span className="nav-brand-subtitle "  style={{ fontSize: "14px" }}>
      MERN STACK DEVELOPER
    </span>

    <div className="nav-tech-stack">
  <img 
    src="https://skillicons.dev/icons?i=mongodb&theme=light" 
    alt="MongoDB" 
  />
  <img 
    src="https://skillicons.dev/icons?i=express&theme=dark" 
    alt="Express.js" 
  />
  <img 
    src="https://skillicons.dev/icons?i=react&theme=light" 
    alt="React" 
  />
  <img 
    src="https://skillicons.dev/icons?i=nodejs&theme=light" 
    alt="Node.js" 
  />
</div>
  </div>
</NavLink>

      {/* DESKTOP LINKS */}
      <nav className="nav-links">
        {navLinks.map((link) => (
          <motion.div
            key={link.name}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <NavLink
              to={link.to}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* ACTIONS */}
      <div className="nav-actions">

        {/* THEME TOGGLE */}
        <button
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label={darkMode ? "Enable light mode" : "Enable dark mode"}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* DESKTOP CTA */}
        <NavLink to="/contact" className="nav-cta" onClick={closeMenu}>
          Let's Talk
          <ArrowUpRight size={16} />
        </NavLink>

        {/* MOBILE BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={closeMenu}
                >
                  {link.name}
                  <ArrowUpRight size={16} />
                </NavLink>
              </motion.div>
            ))}

            <NavLink
              to="/contact"
              className="mobile-cta"
              onClick={closeMenu}
            >
              Let's Work Together
              <ArrowUpRight size={17} />
            </NavLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
