import React from "react";
import { sections } from "../data/portfolio";
import Cards from "./cards";
import Contact from "./contact";
import About from "./about";
import Skills from "./skills";
import Certificates from "./certificates";

const Editor = ({ activeFile, onSelect, children }) => {
  if (!activeFile) {
    return (
      <main className="editor">
        {children}
        <p className="no-file">Open a file from the Explorer.</p>
      </main>
    );
  }

  const { title, intro, items } = sections[activeFile];

  if (activeFile === "about.js") {
    return (
      <main className="editor">
        {children}
        <div className="editor-scroll" key={activeFile}>
          <About items={items} onSelect={onSelect} />
        </div>
      </main>
    );
  }

  return (
    <main className="editor">
      {children}
      <div className="editor-scroll" key={activeFile}>
      <div className={["projects.js", "certificates.js", "skills.js", "contact.js"].includes(activeFile) ? "editor-body wide" : "editor-body"}>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {activeFile === "contact.js" ? <Contact items={items} /> : activeFile === "skills.js" ? <Skills /> : activeFile === "certificates.js" ? <Certificates /> : activeFile === "projects.js" ? <Cards items={items} /> : items.map((item) => (
          <section key={item.name}>
            <h2>{item.name}</h2>
            <p className="meta">
              {item.href ? <a href={item.href}>{item.meta}</a> : item.meta}
            </p>
            {item.text && <p>{item.text}</p>}
          </section>
        ))}
      </div>
      </div>
    </main>
  );
};

export default Editor;
