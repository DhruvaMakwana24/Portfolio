import React from "react";

const ICONS = {
  Email: ["/icons/explorer/email.svg", "#4fc1ff", "Send an email"],
  LinkedIn: ["/icons/linkedin.svg", "#0a84ff", "Connect with me"],
  GitHub: ["/icons/github.svg", "#c586c0", "See my code"],
};

const Contact = ({ items }) => (
  <div className="contacts">
    {items.map((item) => {
      const [icon, color, action] = ICONS[item.name];
      return (
        <a className="contact-card" key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" style={{ "--accent": color }}>
          <span className="contact-logo">
            <img className={item.name === "GitHub" ? "invert" : ""} src={icon} alt="" />
          </span>
          <strong>{item.name}</strong>
          <span className="contact-handle">{item.meta}</span>
          <span className="contact-action">{action} →</span>
        </a>
      );
    })}
  </div>
);

export default Contact;
