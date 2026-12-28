
import React from "react";

// [title, GitHub Dark colour, skills, where you used or learned them]
const GROUPS = [
  [
    "AI Engineering",
    "#d2a8ff",
    "Python, LLM Applications, RAG, LangGraph, AI Agents, NLP, Ollama, Prompt Engineering",
    "SAP Procurement Copilot, CrisisSentinel, PICT, IBM"
  ],
  [
    "Backend and API Development",
    "#79c0ff",
    "Python, FastAPI, REST APIs, SQL, Streamlit",
    "SAP Procurement Copilot, PayFlow AI, GitHub projects"
  ],
  [
    "Databases and Data Engineering",
    "#ffa657",
    "PostgreSQL, pgvector, MySQL, SQLite, SQLAlchemy, Pandas",
    "Procurement Copilot, CrisisSentinel, PayFlow AI"
  ],
  [
    "Machine Learning and Data Science",
    "#7ee787",
    "Scikit-learn, Machine Learning, Data Analysis, Data Processing, Predictive Modelling",
    "Machine Learning for Automotive, ProoV"
  ],
  [
    "Cloud and DevOps",
    "#a5d6ff",
    "Docker, Ollama, Google Cloud, Git, GitHub, DevOps",
    "GitHub projects, Udemy courses"
  ],
  [
    "Additional Development",
    "#ff7b72",
    "JavaScript, React, Next.js, Node.js, PHP, C++, Java, HTML, CSS",
    "Academic work and GitHub projects"
  ],
  [
    "Spoken Languages",
    "#e3b341",
    "English (C2), German (A2, learning)",
    ""
  ],
];

const Skills = () => (
  <div className="skills">
    {GROUPS.map(([title, color, list, source]) => (
      <section
        className="skill-group"
        key={title}
        style={{ "--accent": color }}
      >
        <h2>{title}</h2>

        <ul>
          {list.split(", ").map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        {source && <p>{source}</p>}
      </section>
    ))}
  </div>
);

export default Skills;
