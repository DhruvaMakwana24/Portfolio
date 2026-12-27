import React from "react";
import { sections } from "../data/portfolio";

const Editor = ({ activeFile }) => {
  const { title, intro, items } = sections[activeFile];

  return (
    <main className="editor">
      <div className="tab">{activeFile}</div>
      <div className="editor-body">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {items.map((item) => (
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
