"use client";

import React from "react";
import Avatar from "./avatar";

const About = ({ items, onSelect }) => (
  <div className="about">
    <div className="hero">
      <div className="hero-art">
        <span className="hero-logo">Dhruva</span>
        <span className="hero-name" aria-hidden="true">DHRUVA</span>
        <Avatar />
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
        <div className="hero-resume">
          <strong>Dhruva Makwana</strong>
          <span>M.Sc. SAP Engineering &amp; Analytics</span>
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">Download CV →</a>
        </div>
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

export default About;
