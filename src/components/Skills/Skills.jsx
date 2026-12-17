
// import { motion } from "framer-motion";
// import {
//   Code2, Globe, Database, Server,
//   GitBranch, Terminal, Palette, Smartphone
// } from "lucide-react";
// import "./Skills.css";

// const skillGroups = [
//   {
//     title: "Programming",
//     skills: [
//       { name: "C++", icon: Code2 },
//       { name: "JavaScript", icon: Code2 },
//     ],
//   },
//   {
//     title: "Frontend",
//     skills: [
//       { name: "HTML5", icon: Globe },
//       { name: "CSS3", icon: Palette },
//       { name: "React.js", icon: Code2 },
//       { name: "Responsive Design", icon: Smartphone },
//     ],
//   },
//   {
//     title: "Backend & Database",
//     skills: [
//       { name: "Node.js", icon: Server },
//       { name: "Express.js", icon: Server },
//       { name: "MongoDB", icon: Database },
//       { name: "REST APIs", icon: Terminal },
//     ],
//   },
//   {
//     title: "Tools",
//     skills: [
//       { name: "Git", icon: GitBranch },
//       { name: "GitHub", icon: GitBranch },
//       { name: "VS Code", icon: Terminal },
//     ],
//   },
// ];

// function Skills() {
//   return (
//     <section className="skills-section" id="skills">
//       <div className="section-container">
//         <div className="section-heading">
//           <span className="section-label">MY TOOLKIT</span>
//           <h2 className="section-title">Technical <span>Skills.</span></h2>
//           <p className="section-description">
//             Technologies and tools I use to build web applications.
//           </p>
//         </div>

//         <div className="skills-grid">
//           {skillGroups.map((group, index) => (
//             <motion.div
//               className="skill-group"
//               key={group.title}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.12 }}
//             >
//               <h3>{group.title}</h3>
//               <div className="skill-items">
//                 {group.skills.map((skill) => {
//                   const Icon = skill.icon;
//                   return (
//                     <div className="skill-item" key={skill.name}>
//                       <Icon size={19} />
//                       <span>{skill.name}</span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Skills;




import { motion } from "framer-motion";
import {
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { Smartphone, Code2 } from "lucide-react";

import "./Skills.css";

const rowA = [
  ["C++", SiCplusplus],
  ["JavaScript", SiJavascript],
  ["HTML5", SiHtml5],
  ["CSS3", SiCss],
  ["React.js", SiReact],
  ["Responsive Design", Smartphone],
];

const rowB = [
  ["Node.js", SiNodedotjs],
  ["Express.js", SiExpress],
  ["MongoDB", SiMongodb],
  ["REST APIs", Code2],
  ["Git", SiGit],
  ["GitHub", SiGithub],
  ["VS Code", VscVscode],
];

function Marquee({ skills, reverse = false, speed = 35 }) {
  return (
    <div className="skills-marquee">
      <div
        className={`skills-track ${reverse ? "reverse" : ""}`}
        style={{ "--duration": `${speed}s` }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {skills.map(([name, Icon]) => (
              <li className="skill-item" key={name}>
                <Icon className="skill-icon" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">MY TOOLKIT</span>

          <h2 className="section-title">
            Technologies I <span>Use.</span>
          </h2>

          <p className="section-description">
            Technologies and tools I use to build web applications.
          </p>
        </motion.div>

        <div className="skills-marquee-wrapper">
          <Marquee skills={rowA} speed={35} />
          <Marquee skills={rowB} speed={42} reverse />
        </div>

      </div>
    </section>
  );
}

export default Skills;
