import React from "react";

// [title, VS Code colour, skills, where you used or learned them]
const GROUPS = [
  ["Programming", "#4fc1ff", "Python, JavaScript, SQL, PHP, HTML, CSS", "GitHub projects"],
  ["Web development", "#4ec9b0", "Next.js, React, Bootstrap, jQuery", "GitHub projects, Microsoft workshop"],
  ["Data and AI", "#c586c0", "Pandas, scikit-learn, Machine learning, Data analysis, NLP, RAG, Ollama, Virtual agents", "Projects, ProoV, PICT, IBM, Deloitte"],
  ["Databases", "#dcdcaa", "MySQL, PostgreSQL, pgvector, SQLAlchemy", "Payflow AI, PHP sites, Procurement Copilot"],
  ["Cloud and DevOps", "#ce9178", "Google Cloud, DevOps, Docker, Git, GitHub", "Udemy courses, GitHub projects"],
  ["Security", "#f48771", "Cyber security, Forensic technology", "Deloitte job simulation"],
  ["Spoken languages", "#b5cea8", "English (C2), German (learning, A1–A2)", ""],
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
