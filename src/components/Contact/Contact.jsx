
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../SocialIcons";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const getMessage = () => {
    return `Hello Ritwik!

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`;
  };

  // WhatsApp
 const handleWhatsApp = (e) => {
  e.preventDefault();

  const phone = "919669834243";

  const message = encodeURIComponent(
    `Hello Ritwik!

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`
  );

  const whatsappURL = `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
};

  // Email
  const handleEmail = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact - ${form.name}`
    );

    const body = encodeURIComponent(getMessage());

    window.location.href =
      `mailto:ritwikdubey18@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">

        {/* Heading */}
        <div className="section-heading">
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2 className="section-title">
            Let's Work <span>Together.</span>
          </h2>

          <p className="section-description">
            Have an opportunity, project or idea?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-grid">

          {/* Contact Information */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's start a conversation.</h3>

            <p>
              I'm open to discussing development
              opportunities, collaborations and
              interesting projects.
            </p>

            {/* Email */}
            <a
              href="mailto:ritwikdubey18@gmail.com"
              className="contact-detail"
            >
              <Mail />

              <span>
                <small>Email</small>
                <strong>
                  ritwikdubey18@gmail.com
                </strong>
              </span>
            </a>

            {/* Location */}
            <div className="contact-detail">
              <MapPin />

              <span>
                <small>Location</small>
                <strong>
                  Indore, Madhya Pradesh, India
                </strong>
              </span>
            </div>

            {/* Social Links */}
            <div className="contact-socials">

              <a
                href="https://github.com/ritwik-dubey23"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon />
              </a>

              <a
                href="https://linkedin.com/in/YOUR_USERNAME"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon />
              </a>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="contact-form"
            onSubmit={handleEmail}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <label htmlFor="contact-name">
              Your Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">
              Email Address
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-message">
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your idea..."
              rows="5"
              required
            />

            {/* Action Buttons */}
            <div className="contact-buttons">

              <button
                type="submit"
                className="email-btn"
              >
                <Mail size={17} />
                Send via Email
              </button>

             <button
  type="button"
  className="whatsapp-btn"
  onClick={handleWhatsApp}
>
  <MessageCircle size={18} />
  Send via WhatsApp
</button>

            </div>

          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
