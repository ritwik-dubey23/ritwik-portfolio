
import Contact from "../components/Contact/Contact";
import { motion } from "framer-motion";
import "./pages.css";

function ContactPage() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <motion.div
          className="page-hero-inner"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="page-kicker">GET IN TOUCH</span>
          <h1>Let's Work <span>Together.</span></h1>
          <p className="page-intro">
            Have an opportunity, collaboration or project in mind?
            Reach out by email or WhatsApp and I’ll get back to you.
          </p>
        </motion.div>
      </section>

      <div className="contact-page-wrap">
        <Contact />
      </div>
    </main>
  );
}

export default ContactPage;
