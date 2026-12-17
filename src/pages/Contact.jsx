import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contact | Khushi Shah";
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Unable to send message right now.");
      }

      setStatus({
        type: "success",
        text: trimmedName
          ? `Thank you, ${trimmedName}. Your message has been saved.`
          : "Thank you. Your message has been saved.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err.message || "Unable to send message right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <h1 className="enter-up enter-delay-1">Contact</h1>
        <p className="enter-up enter-delay-2">
          Have a question or want to work together? Send a message or reach out
          directly.
        </p>
      </div>

      <section className="section contact-layout">
        <Reveal as="form" className="contact-form" onSubmit={handleSubmit} delay={60}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
          <p
            className={`form-status${
              status.type === "error" ? " form-status-error" : ""
            }`}
            aria-live="polite"
          >
            {status.text}
          </p>
        </Reveal>

        <Reveal as="aside" className="info-box" delay={160}>
          <h2>Direct Links</h2>
          <ul className="contact-details">
            <li>
              <strong>Email</strong>
              <a href="mailto:ankitashah464@gmail.com">
                ankitashah464@gmail.com
              </a>
            </li>
            <li>
              <strong>Phone</strong>
              <a href="tel:+917016697904">+91 7016697904</a>
            </li>
            <li>
              <strong>GitHub</strong>
              <a
                href="https://github.com/khushi-shah701"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/khushi-shah701
              </a>
            </li>
            <li>
              <strong>LinkedIn</strong>
              <a
                href="https://www.linkedin.com/in/khushi-shah2006"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/khushi-shah2006
              </a>
            </li>
            <li>
              <strong>Location</strong>
              Mehsana, Gujarat
            </li>
          </ul>
        </Reveal>
      </section>
    </>
  );
}
