"use client";

import React, { useEffect, useRef, useState } from "react";

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const COVERS = ["used-car-price-prediction", "payflow-ai-in-progress", "crisissentinel", "procurement-copilot", "team-mavericks-website", "arcane", "interview-website"];
const cover = (item) => item.image || `/covers/${COVERS.includes(slug(item.name)) ? slug(item.name) : "default"}.svg`;

// GitHub Dark syntax colours, one per card
const ACCENTS = ["#79c0ff", "#7ee787", "#d2a8ff", "#ffa657", "#a5d6ff", "#56d4dd", "#e3b341", "#ff7b72"];

const LinkButton = ({ href, children }) => (
  <a className="card-button" href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Card = ({ item, accent }) => {
  const [open, setOpen] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const textRef = useRef(null);
  const tagsRef = useRef(null);

  // Show "Read more" only if the text or the tags are cut off
  useEffect(() => {
    const check = () => {
      if (open) return;
      const cut = (el) => el.scrollHeight > el.clientHeight + 1;
      setIsLong(cut(textRef.current) || cut(tagsRef.current));
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [open]);

  return (
    <article className={open ? "card open" : "card"} style={{ "--accent": accent }}>
      <div className="card-cover">
        <img src={cover(item)} alt="" />
      </div>
      <div className="card-body">
        <h2>{item.name}</h2>
        <p ref={textRef} className="card-text">{item.text}</p>
        <button
          type="button"
          className="read-more"
          style={{ visibility: isLong ? "visible" : "hidden" }}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Show less" : "Read more"}
        </button>
        <ul ref={tagsRef} className="tags">
          {item.meta.replace(" (view on GitHub)", "").split(", ").map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {item.href && <LinkButton href={item.href}>View on GitHub</LinkButton>}
        {item.certificate && <LinkButton href={item.certificate}>View certificate</LinkButton>}
      </div>
    </article>
  );
};

const Cards = ({ items }) => (
  <div className="cards">
    {items.map((item, i) => (
      <Card key={item.name} item={item} accent={ACCENTS[i % ACCENTS.length]} />
    ))}
  </div>
);

export default Cards;
