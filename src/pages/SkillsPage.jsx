
import { motion } from "framer-motion";
import {
  Code2, LayoutTemplate, Server, Database, Wrench,
  ArrowUpRight,
} from "lucide-react";
import {
  SiCplusplus, SiJavascript, SiHtml5, SiCss, SiReact,
  SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import "./pages.css";

const categories = [
  {
    title: "Programming",
    icon: Code2,
    skills: [["C++", SiCplusplus], ["JavaScript", SiJavascript]],
  },
  {
    title: "Frontend",
    icon: LayoutTemplate,
    skills: [
      ["HTML", SiHtml5],
      ["CSS", SiCss],
      ["React.js", SiReact],
      ["Responsive Design", Smartphone],
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      ["Node.js", SiNodedotjs],
      ["Express.js", SiExpress],
      ["REST APIs", Code2],
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [["MongoDB", SiMongodb]],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      ["Git", SiGit],
      ["GitHub", SiGithub],
      ["VS Code", VscVscode],
      ["Postman", Code2],
    ],
  },
];

function SkillsPage() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <motion.div
          className="page-hero-inner"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="page-kicker">MY TOOLKIT</span>
          <h1>Technical <span>Skills.</span></h1>
          <p className="page-intro">
            Technologies I use to design interfaces, build server-side functionality
            and create complete responsive applications.
          </p>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="skills-category-grid">
          {categories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            return (
              <motion.article
                className="skill-category"
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.08 }}
              >
                <h3><CategoryIcon size={20} /> {category.title}</h3>
                <ul className="skill-category-list">
                  {category.skills.map(([name, Icon]) => (
                    <li key={name}>
                      <Icon size={17} />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="page-section page-cta">
        <h2>See these skills in real projects.</h2>
        <p>Explore the applications and interfaces built with this toolkit.</p>
        <Link to="/projects" className="gradient-btn">
          Explore Projects <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default SkillsPage;
