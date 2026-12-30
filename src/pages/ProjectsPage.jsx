
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import "./pages.css";

const projects = [
  {
    title: "Stayza",
    category: "PG & Co-living Platform",
    description:
      "A web application designed to help users discover and explore PG and co-living accommodations.",
    problem:
      "Makes accommodation discovery easier by presenting property information in one organized interface.",
    features: ["Property discovery", "Responsive accommodation listings", "Full-stack application structure"],
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    images: [
      "/styaza/Screenshot 2026-12-16 171957.png",
      "/styaza/Screenshot 2026-12-16 171942.png",
      "/styaza/Screenshot 2026-12-16 171804.png",
      "/styaza/Screenshot 2026-12-16 171701.png",
    ],
    github: "https://github.com/ritwik-dubey23/styaza-",
    live: "",
  },
  {
    title: "Maharaj Ji / Pandit Ji",
    category: "MERN Service Booking Platform",
    description:
      "A booking platform where users can book religious services and providers can receive and manage booking requests.",
    problem:
      "Connects users and service providers through a structured booking workflow with status and location-related functionality.",
    features: ["Service booking flow", "Booking request management", "Real-time status updates", "Location-related functionality"],
    technologies: ["React", "Node.js", "MongoDB", "Socket.IO"],
    images: [
      "/maharajji/Screenshot 2026-12-16 171246.png",
      "/maharajji/Screenshot 2026-12-16 171151.png",
      "/maharajji/Screenshot 2026-12-16 171114.png",
      "/maharajji/Screenshot 2026-12-16 171038.png",
      "/maharajji/Screenshot 2026-12-16 171013.png",
    ],
    github: "https://github.com/ritwik-dubey23/pandit-ji-live-tracking",
    live: "https://pandit-ji-frontend.onrender.com",
  },
  {
    title: "Fincorp",
    category: "Finance Website",
    description:
      "A finance-focused web experience with a clean, responsive interface.",
    problem:
      "Presents financial service information through a modern and accessible web layout.",
    features: ["Responsive interface", "Structured content sections", "Modern visual presentation"],
    technologies: ["React", "JavaScript", "CSS"],
    images: [
      "/fincrop/Screenshot 2026-12-17 144824.png",
      "/fincrop/Screenshot 2026-12-17 144812.png",
      "/fincrop/Screenshot 2026-12-17 144754.png",
    ],
    github: "https://github.com/ritwik-dubey23/Fincorp",
    live: "https://fincorp-bnwj.onrender.com",
  },
  {
    title: "Lakhalaj Marble",
    category: "Commercial Business Website",
    description:
      "A commercial marble and tiles website with product categories and an admin management system.",
    problem:
      "Provides a public product experience while organizing business content and product management.",
    features: ["Product categories", "Admin management", "Cloud image support", "Responsive website"],
    technologies: ["React", "Vite", "MongoDB", "Cloudinary"],
    images: [
      "/Lakhalaj Marble/Screenshot 2026-12-17 145442.png",
      "/Lakhalaj Marble/Screenshot 2026-12-17 145345.png",
      "/Lakhalaj Marble/Screenshot 2026-12-17 145104.png",
      "/Lakhalaj Marble/Screenshot 2026-12-17 144919.png",
    ],
    github: "https://github.com/ritwik-dubey23/Lakhalaj-Marble-Bistan",
    live: "https://lakhalaj-marble-bistan.vercel.app/",
  },
];

function ProjectSlideshow({ project }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (project.images.length < 2) return undefined;

    const interval = setInterval(() => {
      setActive((current) => (current + 1) % project.images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [project.images.length]);

  const showPrevious = () => {
    setActive((current) => (current - 1 + project.images.length) % project.images.length);
  };

  const showNext = () => {
    setActive((current) => (current + 1) % project.images.length);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.img
          key={project.images[active]}
          src={project.images[active]}
          alt={`${project.title} - ${project.category} by Ritwik Dubey, screenshot ${active + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </AnimatePresence>

      {project.images.length > 1 && (
        <>
          <button
            type="button"
            className="project-slideshow-control project-slideshow-previous"
            onClick={showPrevious}
            aria-label={`Previous ${project.title} screenshot`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="project-slideshow-control project-slideshow-next"
            onClick={showNext}
            aria-label={`Next ${project.title} screenshot`}
          >
            <ChevronRight size={20} />
          </button>
          <div className="project-slideshow-dots" aria-label="Choose screenshot">
            {project.images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={index === active ? "active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show ${project.title} screenshot ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function ProjectsPage() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <motion.div
          className="page-hero-inner"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="page-kicker">SELECTED WORK</span>
          <h1>Featured <span>Projects.</span></h1>
          <p className="page-intro">
            Practical full-stack and frontend projects built to solve structured
            real-world workflows and present information clearly.
          </p>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="project-showcase-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-showcase"
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="project-showcase-image">
                <ProjectSlideshow project={project} />
              </div>
              <div className="project-showcase-content">
                <span className="page-kicker">{project.category}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="project-problem">
                  <strong>Problem solved:</strong> {project.problem}
                </div>
                <p><strong>Key features:</strong> {project.features.join(" • ")}</p>
                <div className="project-stack">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <GithubIcon size={17} /> GitHub <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span>GitHub URL: Placeholder</span>
                  )}
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live Demo <ExternalLink size={16} />
                    </a>
                  ) : (
                    <span>Live Demo not available...</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProjectsPage;
