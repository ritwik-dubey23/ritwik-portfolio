
// // import { useState, useEffect } from "react";
// // import { AnimatePresence } from "framer-motion";
// // import Intro from "./components/Intro/Intro.jsx";
// // import Hero from "./components/Hero/Hero.jsx"

// // import Navbar from "./components/Navbar/Navbar";
// // function App() {
// //   const [showIntro, setShowIntro] = useState(true);

// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setShowIntro(false);
// //     }, 3200);

// //     return () => clearTimeout(timer);
// //   }, []);

// //   return (
// //     <>
// //       <Navbar />
// //       <AnimatePresence>
// //         {showIntro && <Intro key="intro" />}
      
      
      
      
// //       </AnimatePresence>
// // {/* 
// //       {!showIntro && (
// //         <main>
// //           <h1>Ritwik Dubey</h1>
// //           <p>MERN Stack Developer</p>
// //         </main>
// //       )} */}
      
      
// //       <Hero />
      
      
      
// //     </>
// //   );
// // }

// // export default App;

// import { useState, useEffect } from "react";
// import { AnimatePresence } from "framer-motion";

// import Navbar from "./components/Navbar/Navbar";
// import Hero from "./components/Hero/Hero";
// import About from "./components/About/About";
// import Skills from "./components/Skills/Skills";
// import Projects from "./components/Projects/Projects";
// import Experience from "./components/Experience/Experience";
// import Contact from "./components/Contact/Contact";
// import Footer from "./components/Footer/Footer";
// import Intro from "./components/Intro/Intro.jsx";

// import "./App.css";

// function App() {
//   const [showIntro, setShowIntro] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowIntro(false);
//     }, 3200);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <>
//       <AnimatePresence mode="wait">
//         {showIntro ? (
//           <Intro key="intro" />
//         ) : (
//           <div key="portfolio">
//             <Navbar />

//             <main>
//               <Hero />
//               <About />
//               <Skills />
//               <Projects />
//               <Experience />
//               <Contact />
//             </main>

//             <Footer />
//           </div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// export default App;





import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Intro from "./components/Intro/Intro";
import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import Footer from "./components/Footer/Footer";

import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro key="intro" />
        ) : (
          <div key="portfolio">
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Home />} />
            </Routes>

            <Footer />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
