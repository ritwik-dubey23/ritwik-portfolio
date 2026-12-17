
import { motion } from "framer-motion";
import { Code2, Rocket, GraduationCap } from "lucide-react";
import "./About.css";

const highlights = [
  {
    icon: Code2,
    title: "Clean Development",
    text: "Building maintainable and scalable web applications.",
  },
  {
    icon: Rocket,
    title: "Practical Projects",
    text: "Turning ideas into functional digital experiences.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    text: "Improving development and problem-solving skills.",
  },
];

function About() {
  return (
    <section className="about section-container" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>
        <h2 className="section-title">About <span>Me.</span></h2>
      </div>

      <div className="about-grid">
        <motion.div
          className="about-main"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>Passionate about building for the web.</h3>
          <p>
            I'm Ritwik Dubey, a Computer Science student and MERN
            Stack Developer who enjoys building modern web applications.
            I work with React, Node.js, Express and MongoDB to create
            responsive and practical solutions.
          </p>
          <p>
            I believe in learning by building, improving my coding
            fundamentals and creating experiences that are simple
            and useful.
          </p>

          <div className="about-education">
            <span>EDUCATION</span>
            <strong>B.Tech – Computer Science & IT</strong>
            <small>Institute of Engineering & Science, IPS Academy, Indore</small>
            <small>2023 – 2027</small>
          </div>
        </motion.div>

        <div className="about-highlights">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                className="about-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="about-icon"><Icon size={22} /></div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
