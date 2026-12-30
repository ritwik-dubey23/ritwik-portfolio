
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { GithubIcon } from "../SocialIcons";
import "./Projects.css";

const projects = [
  {
    number: "1",
    name: "Stayza",
    category: "PG & Co-living Platform",
    description:
      "A property discovery platform designed to help users explore PG and co-living spaces.",
   images: [
  "/styaza/Screenshot 2026-12-16 171957.png",
  "/styaza/Screenshot 2026-12-16 171942.png",
  "/styaza/Screenshot 2026-12-16 171804.png",
  "/styaza/Screenshot 2026-12-16 171701.png",
],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/ritwik-dubey23/styaza-",
    live: "#",
  },
  {
    number: "2",
    name: "Maharaj Ji",
    category: "Pandit Booking Platform",
    description:
      "A booking platform connecting users with pandits, featuring booking workflows and real-time status updates.",
  images: [
  "/maharajji/Screenshot 2026-12-16 171246.png",
  "/maharajji/Screenshot 2026-12-16 171151.png",
  "/maharajji/Screenshot 2026-12-16 171114.png",
  "/maharajji/Screenshot 2026-12-16 171038.png",
  "/maharajji/Screenshot 2026-12-16 171013.png",
],
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    github: "https://github.com/ritwik-dubey23/pandit-ji-live-tracking",
    live: "https://pandit-ji-frontend.onrender.com",
  },
  
   {
    number: "3",
    name: "Fincorp",
    category: "Finance Website",
    description:
      "A finance-focused web experience built with a responsive interface.",
    images: [
  "/fincrop/Screenshot 2026-12-17 144824.png",
  "/fincrop/Screenshot 2026-12-17 144812.png",
  "/fincrop/Screenshot 2026-12-17 144754.png",
],
    stack: ["React", "JavaScript", "CSS"],
    github: "https://github.com/ritwik-dubey23/Fincorp",
    live: "https://fincorp-bnwj.onrender.com",
  },
  {
    number: "4",
    name: "Lakhalaj Marble",
    category: "Commercial Business Website",
    description:
      "A commercial marble and tiles website with product categories and an admin management system.",
   images: [
  "/Lakhalaj Marble/Screenshot 2026-12-17 145442.png",
  "/Lakhalaj Marble/Screenshot 2026-12-17 145345.png",
  // "/Lakhalaj Marble/Screenshot 2026-12-17 145330.png",
  "/Lakhalaj Marble/Screenshot 2026-12-17 145104.png",
  "/Lakhalaj Marble/Screenshot 2026-12-17 144919.png",
],
    stack: ["React", "Vite", "MongoDB", "Cloudinary"],
    github:
      "https://github.com/ritwik-dubey23/Lakhalaj-Marble-Bistan",
    live: "https://lakhalaj-marble-bistan.vercel.app/",
  },
 
];

function ProjectSlideshow({ project }) {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((prev) => (prev + 1) % project.images.length);
  };

  const previous = () => {
    setActive(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  useEffect(() => {
    if (project.images.length <= 1) return;

    const interval = setInterval(next, 3500);
    return () => clearInterval(interval);
  }, [project.images.length]);

  return (
    <div className="project-image">
      <AnimatePresence mode="wait">
        <motion.img
          key={project.images[active]}
          src={project.images[active]}
          alt={`${project.name} - ${project.category} built by Ritwik Dubey, screenshot ${active + 1}`}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        />
      </AnimatePresence>

      <span className="project-number">{project.number}</span>

      {project.images.length > 1 && (
        <>
          <button
            className="slide-arrow slide-prev"
            onClick={previous}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            className="slide-arrow slide-next"
            onClick={next}
            aria-label="Next screenshot"
          >
            <ChevronRight size={19} />
          </button>

          <div className="slide-dots">
            {project.images.map((_, index) => (
              <button
                key={index}
                className={active === index ? "active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show screenshot ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">SELECTED WORK</span>

          <h2 className="section-title">
            Featured <span>Projects.</span>
          </h2>

          <p className="section-description">
            Real projects, practical problem-solving, and things I've built along the way.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <ProjectSlideshow project={project} />

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon size={17} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>

                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
