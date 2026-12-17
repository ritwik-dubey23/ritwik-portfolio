
import { motion } from "framer-motion";
import { GraduationCap, BriefcaseBusiness } from "lucide-react";
import "./Experience.css";

const timeline = [
  {
    icon: GraduationCap,
    type: "Education",
    title: "B.Tech – Computer Science & IT",
    place: "IPS Academy, Indore",
    date: "2023 – 2027",
    description:
      "Studying computer science, programming fundamentals and software development.",
  },
  {
    icon: BriefcaseBusiness,
    type: "Project Experience",
    title: "MERN Stack Developer",
    place: "Personal Projects",
    date: "2025 – Present",
    description:
      "Building full-stack applications using React, Node.js, Express, MongoDB and real-time technologies.",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">MY JOURNEY</span>
          <h2 className="section-title">Experience & <span>Education.</span></h2>
        </div>

        <div className="timeline">
          {timeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="timeline-item"
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="timeline-icon">
                  <Icon size={21} />
                </div>

                <div className="timeline-card">
                  <span className="timeline-type">{item.type}</span>
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.place}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
