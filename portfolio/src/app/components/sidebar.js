"use client";

import React, { useState } from "react";
import Image from "next/image";
import "../styles/components.css";

const GITHUB_URL = "https://github.com/DhruvaMakwana24";
const FILES = ["about.js", "projects.js", "skills.js", "contact.js"];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeFile, setActiveFile] = useState(FILES[0]);

  return (
    <aside className="sidebar">
      <div className="activity-bar">
        <button
          type="button"
          className={isOpen ? "activity-item active" : "activity-item"}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle explorer"
          aria-expanded={isOpen}
        >
          <Image src="/icons/files.svg" alt="" width={24} height={24} />
        </button>

        <a
          className="activity-item"
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <Image src="/icons/github.svg" alt="" width={24} height={24} />
        </a>
      </div>

      {isOpen && (
        <div className="explorer">
          <p className="explorer-title">Explorer</p>
          <p className="explorer-folder">
            <Image src="/icons/folder.svg" alt="" width={16} height={16} />
            Portfolio
          </p>
          <ul>
            {FILES.map((file) => (
              <li key={file}>
                <button
                  type="button"
                  className={file === activeFile ? "file active" : "file"}
                  onClick={() => setActiveFile(file)}
                >
                  <Image src="/icons/code.svg" alt="" width={16} height={16} />
                  {file}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
