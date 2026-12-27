import React from "react";
import { certificates } from "../data/certificates";

const Certificates = () => (
  <div className="certs">
    {certificates.map((item) => (
      <article className="cert" key={item.name}>
        <img src={item.preview} alt="" loading="lazy" />
        <h2>{item.name}</h2>
        <p>{item.about}</p>
        <a href={item.file} target="_blank" rel="noopener noreferrer">View certificate</a>
      </article>
    ))}
  </div>
);

export default Certificates;
