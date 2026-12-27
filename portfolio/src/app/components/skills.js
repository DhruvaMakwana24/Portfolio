import React from "react";

// [title, GitHub Dark colour, skills, where you used or learned them]
const GROUPS = [
  ["Programming", "#79c0ff", "Python, JavaScript, SQL, PHP, HTML, CSS", "GitHub projects"],
  ["Web development", "#7ee787", "Next.js, React, Bootstrap, jQuery", "GitHub projects, Microsoft workshop"],
  ["Data and AI", "#d2a8ff", "Pandas, scikit-learn, Machine learning, Data analysis, NLP, RAG, Ollama, Virtual agents", "Projects, ProoV, PICT, IBM, Deloitte"],
  ["Databases", "#ffa657", "MySQL, PostgreSQL, pgvector, SQLAlchemy", "Payflow AI, PHP sites, Procurement Copilot"],
  ["Cloud and DevOps", "#a5d6ff", "Google Cloud, DevOps, Docker, Git, GitHub", "Udemy courses, GitHub projects"],
  ["Security", "#ff7b72", "Cyber security, Forensic technology", "Deloitte job simulation"],
  ["Spoken languages", "#e3b341", "English (C2), German (learning, A1–A2)", ""],
];

const Skills = () => (
  <div className="skills">
    {GROUPS.map(([title, color, list, source]) => (
      <section className="skill-group" key={title} style={{ "--accent": color }}>
        <h2>{title}</h2>
        <ul>
          {list.split(/, (?![^(]*\))/).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        {source && <p>{source}</p>}
      </section>
    ))}
  </div>
);

export default Skills;
