
import { motion } from "framer-motion";
import "./intro.css";

function Intro() {
  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7 }}
    >
      <div className="intro-glow">

        <motion.svg
          viewBox="0 0 200 200"
          className="intro-logo"
        >
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
            <stop offset="0%" stopColor="#4b38f8" />
<stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>

          {/* Outer Circle */}
          <motion.circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />


{/* R Letter */}
<motion.path
 d="M55 145 V55 H90 C120 55 120 95 90 95 H55 M90 95 L108 150"  fill="none"
  stroke="url(#logoGradient)"
  strokeWidth="5"
  strokeLinecap="round"
  strokeLinejoin="round"
  initial={{ pathLength: 0 }}
  animate={{ pathLength: 1 }}
  transition={{
    duration: 1.2,
    delay: 0.7,
    ease: "easeInOut"
  }}
/>




{/* D Letter */}
<motion.path
  d="M126 55 V145 C190 145 190 55 120 55"
  fill="none"
  stroke="url(#logoGradient)"
  strokeWidth="5"
  strokeLinecap="round"
  strokeLinejoin="round"
  initial={{ pathLength: 0 }}
  animate={{ pathLength: 1 }}
  transition={{ duration: 1.2, delay: 1.5, ease: "easeInOut" }}
/>

        </motion.svg>
      </div>
    </motion.div>
  );
}

export default Intro;
