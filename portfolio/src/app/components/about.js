"use client";

import React, { useEffect, useState } from "react";

const About = ({ items, onSelect }) => {
  const [hasCv, setHasCv] = useState(false);

  // The resume box appears once public/cv.pdf exists
  useEffect(() => {
    fetch("/cv.pdf", { method: "HEAD" })
      .then((res) => setHasCv(res.ok))
      .catch(() => {});
  }, []);

  return (
    <div className="about">
      <div className="hero">
        <div className="hero-art">
          <span className="hero-logo">Dhruva</span>
          <svg className="hero-name" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
            <text x="0" y="285" textLength="600" lengthAdjust="spacingAndGlyphs">DHRUVA</text>
          </svg>
          <img className="hero-photo" src="/me.webp" alt="Dhruva Makwana" />
          <div className="hero-actions">
            <p>— SAP, data and AI student</p>
            <button type="button" className="hero-main" onClick={() => onSelect("projects.js")}>
              View my work <span>→</span>
            </button>
            <button type="button" className="hero-link" onClick={() => onSelect("contact.js")}>
              Get in touch
            </button>
          </div>
        </div>

        <div className="hero-panel">
          <h1>
            Hi, I’m <em>Dhruva</em>. I build <em>data and AI</em> projects for real business problems.
          </h1>
          {hasCv && (
            <div className="hero-resume">
              <strong>Dhruva Makwana</strong>
              <span>M.Sc. SAP Engineering &amp; Analytics</span>
              <a href="/cv.pdf" download>Download CV →</a>
            </div>
          )}
          <p className="hero-status">● Open to internships and working student roles</p>
          <p>Heidelberg, Germany</p>
        </div>
      </div>

      <div className="about-list">
        {items.map((item) => (
          <section key={item.name}>
            <h2>{item.name}</h2>
            <p className="meta">{item.meta}</p>
          </section>
        ))}
      </div>
    </div>
  );
};

export default About;
