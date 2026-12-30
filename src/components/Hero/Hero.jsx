
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Hero.css";
import ParticleField from "./ParticleField.jsx";
// Animation Variants
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const roles = [
  "MERN Stack Developer",
  "React Developer",
  "UI/UX Developer",
  "Full Stack Developer",
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
  {/* Three.js Particle Background */}
  <ParticleField />
      {/* Background Glow */}
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* Left Content */}
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={reveal} className="hero-badge">
            <span className="status-dot"></span>
            Available for Opportunities
          </motion.div>

          <motion.p variants={reveal} className="hero-intro">
            HELLO, I'M
          </motion.p>

          <motion.h1 variants={reveal} className="hero-title">
            Ritwik <span>Dubey.</span>
          </motion.h1>

          {/* Animated Role */}
          <div className="hero-role-wrapper">
            <AnimatePresence mode="wait">
              <motion.h2
                key={roleIndex}
                className="hero-role"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut",
                }}
              >
                {roles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <motion.p variants={reveal} className="hero-description">
            I build modern, responsive and scalable web applications
            with a focus on clean design, smooth experiences
            and meaningful functionality.
          </motion.p>

          <motion.div variants={reveal} className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect
            </a>
          </motion.div>

          <motion.div variants={reveal} className="hero-socials">
            {/* Add GitHub and LinkedIn links here */}
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: "easeOut",
          }}
        >
          <div className="hero-image-glow"></div>

          <motion.div
            className="hero-image-wrapper"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img
              src="/profile.png"
              alt="Ritwik Dubey - MERN Stack Developer from Indore, India"
              className="hero-image"
            />
          </motion.div>

          <motion.div
            className="floating-card"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <span className="floating-icon">✦</span>
            <div>
              <strong>Creative Developer</strong>
              <p>Building digital experiences</p>
            </div>
          </motion.div>
        </motion.div>

      </div>

      <div className="hero-scroll">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Hero;
