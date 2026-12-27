import React from "react";
import { sections } from "../data/portfolio";
import Cards from "./cards";
import Skills from "./skills";
import Certificates from "./certificates";

const Editor = ({ activeFile }) => {
  const { title, intro, items } = sections[activeFile];

  return (
    <main className="editor">
      <div className="tab">{activeFile}</div>
      <div className={["projects.js", "certificates.js", "skills.js"].includes(activeFile) ? "editor-body wide" : "editor-body"}>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {activeFile === "skills.js" ? <Skills /> : activeFile === "certificates.js" ? <Certificates /> : activeFile === "projects.js" ? <Cards items={items} /> : items.map((item) => (
          <section key={item.name}>
            <h2>{item.name}</h2>
            <p className="meta">
              {item.href ? <a href={item.href}>{item.meta}</a> : item.meta}
            </p>
            {item.text && <p>{item.text}</p>}
          </section>
        ))}
      </div>
    </main>
  );
};

export default Editor;
