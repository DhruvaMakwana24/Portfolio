import React from "react";
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const COVERS = ["used-car-price-prediction", "payflow-ai-in-progress", "crisissentinel", "procurement-copilot", "team-mavericks-website", "arcane", "interview-website"];
const cover = (item) => item.image || `/covers/${COVERS.includes(slug(item.name)) ? slug(item.name) : "default"}.svg`;

// VS Code syntax colours, one per card
const ACCENTS = ["#4fc1ff", "#4ec9b0", "#c586c0", "#dcdcaa", "#ce9178", "#9cdcfe", "#b5cea8", "#f48771"];

const LinkButton = ({ href, children }) => (
  <a className="card-button" href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Cards = ({ items }) => (
  <div className="cards">
    {items.map((item, i) => (
      <article className="card" key={item.name} style={{ "--accent": ACCENTS[i % ACCENTS.length] }}>
        <div className="card-cover">
          <img src={cover(item)} alt="" />
        </div>
        <div className="card-body">
          <h2>{item.name}</h2>
          <p>{item.text}</p>
          <ul className="tags">
            {item.meta.replace(" (view on GitHub)", "").split(", ").map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {item.href && <LinkButton href={item.href}>View on GitHub</LinkButton>}
          {item.certificate && <LinkButton href={item.certificate}>View certificate</LinkButton>}
        </div>
      </article>
    ))}
  </div>
);

export default Cards;
