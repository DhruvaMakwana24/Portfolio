"use client";

import React from "react";
import Avatar from "./avatar";

const RESUME = [
  ["Profile", ["M.Sc. SAP Engineering & Analytics student and computer science graduate, focused on AI assistants, RAG pipelines and backend APIs on business data."]],
  ["Looking for", ["A working student role in AI engineering and software development: up to 20 h a week in term, 40 h in breaks."]],
  ["Education", ["M.Sc. SAP Engineering & Analytics, Hochschule Fresenius, 2026–2028 (grade 1.5)", "B.E./B.Tech. Computer Science, KIT College of Engineering, 2025"]],
  ["Experience", ["Web Development Intern, SFS India Pvt Ltd, Jan–Apr 2025"]],
  ["Projects", ["SAP Procurement Copilot", "PayFlow AI (in progress)", "CrisisSentinel (hackathon, team of 3)", "Used-car price prediction"]],
  ["Languages", ["English C2, German A2"]],
];

const About = ({ onSelect }) => (
  <div className="about">
    <div className="hero">
      <div className="hero-art">
        <span className="hero-name" aria-hidden="true">DHRUVA</span>
        <Avatar />
        <div className="hero-text">
          <h1>Hi, I’m <em>Dhruva</em>. I build <em>data and AI</em> projects for real business problems.</h1>
          <button type="button" className="hero-main" onClick={() => onSelect("projects.js")}>View my work →</button>
          <button type="button" className="hero-ghost" onClick={() => onSelect("contact.js")}>Get in touch</button>
        </div>
      </div>

      <aside className="resume" aria-label="Resume">
        <header>
          <h2>Resume</h2>
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">Download CV (German)</a>
        </header>
        {RESUME.map(([title, lines]) => (
          <section key={title}>
            <h3>{title}</h3>
            {lines.map((line) => <p key={line}>{line}</p>)}
          </section>
        ))}
      </aside>
    </div>
  </div>
);

export default About;
