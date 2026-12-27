import React from "react";
import Wire from "./wire";

const Cards = ({ items }) => (
  <div className="cards">
    {items.map((item, i) => (
      <article className="card" key={item.name}>
        <h2>{item.name}</h2>
        <p className="meta">{item.meta.replace(" (view on GitHub)", "")}</p>
        <p>{item.text}</p>
        {item.href && <a href={item.href}>View on GitHub</a>}
        {item.certificate && <a href={item.certificate} target="_blank" rel="noopener noreferrer">View certificate</a>}
        <Wire index={i} />
      </article>
    ))}
  </div>
);

export default Cards;
