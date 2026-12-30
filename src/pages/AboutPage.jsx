
import { motion } from "framer-motion";
import { Code2, Rocket, GraduationCap, Target, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./pages.css";

function AboutPage() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <motion.div
          className="page-hero-inner"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="page-kicker">GET TO KNOW ME</span>
          <h1>About <span>Me.</span></h1>
          <p className="page-intro">
            Computer Science student and MERN Stack developer focused on building
            practical, responsive and maintainable web applications.
          </p>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="about-profile-grid">
          <motion.img
            className="about-profile-image"
            src="/profile.png"
            alt="Ritwik Dubey - Full Stack Web Developer and React Developer"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          />

          <motion.div
            className="about-detail-copy"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="about-detail-title">Building useful experiences through code.</h2>
            <p>
              I'm Ritwik Dubey, a Computer Science and IT student who enjoys
              turning ideas into complete web applications. I work across the
              MERN stack and care about clean interfaces, responsive layouts,
              straightforward functionality and maintainable code.
            </p>
            <p>
              My journey is built around learning by doing: developing complete
              projects, solving real workflow problems and continuously improving
              my fundamentals in React, JavaScript and backend development.
            </p>

            <div className="education-card">
              <span>EDUCATION</span>
              <strong>B.Tech - Computer Science & IT</strong>
              <small>Institute of Engineering & Science, IPS Academy, Indore</small>
              <small>2023 - 2027</small>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-grid">
          {[
            {
              icon: Code2,
              title: "Development Interests",
              text: "Full-stack web applications, real-time systems, booking workflows, dashboards and responsive product interfaces.",
            },
            {
              icon: Rocket,
              title: "My Approach",
              text: "Understand the user problem, break the solution into practical features, build iteratively and test across devices.",
            },
            {
              icon: GraduationCap,
              title: "Learning Mindset",
              text: "I continue improving JavaScript, React, backend architecture, database design and software engineering fundamentals.",
            },
            {
              icon: Target,
              title: "Personal Goals",
              text: "Build more polished full-stack products, contribute to real-world engineering teams and grow as a reliable developer.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article className="page-card icon-card" key={item.title}>
                <div className="icon-card-icon"><Icon size={21} /></div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="page-section page-cta">
        <h2>Let's build something meaningful.</h2>
        <p>Explore my work or start a conversation about an opportunity or project.</p>
        <div className="page-actions" style={{ justifyContent: "center" }}>
          <Link to="/projects" className="gradient-btn">
            View Projects <ArrowUpRight size={17} />
          </Link>
          <Link to="/contact" className="outline-btn">Get In Touch</Link>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
