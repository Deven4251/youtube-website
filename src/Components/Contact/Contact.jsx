import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink = `mailto:devendramishra778585@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Contact Heading with Khaby Image */}

        <div className="contact-heading">
          <div className="contact-heading-content">
            <img
              src="/images/khaby-lamee.png"
              alt="Khaby Lame"
              className="contact-khaby-image"
            />

            <div className="contact-heading-text">
              <span className="contact-tag">GET IN TOUCH</span>

              <h2>
                Let's <span>Connect.</span>
              </h2>
            </div>
          </div>

          <p>
            Have a question about Python, programming, or a tutorial? Feel free
            to reach out. Let's learn and grow together.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}

          <div className="contact-info">
            <h3>Let's Talk!</h3>

            <p className="contact-info-text">
              Whether you're a beginner or an experienced developer, I'm always
              open to discussing programming and technology.
            </p>

            <div className="contact-detail">
              <span className="contact-detail-icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>devendramishra778585@gmail.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">▶️</span>
              <div>
                <h4>YouTube</h4>
                <p>Devendra: THE OG DEV</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">💻</span>
              <div>
                <h4>Developer Community</h4>
                <p>Learn. Code. Build.</p>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Contact Form */}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
