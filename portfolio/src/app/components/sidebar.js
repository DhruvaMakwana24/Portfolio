"use client";

import React, { useState } from "react";
import Image from "next/image";
import "../styles/components.css";

import { files, GITHUB_URL } from "../data/portfolio";

export const FILE_ICONS = {
  "about.js": "readme",
  "projects.js": "react",
  "skills.js": "tune",
  "certificates.js": "certificate",
  "contact.js": "email",
};

const Sidebar = ({ activeFile, onSelect }) => {
  const [isOpen, setIsOpen] = useState(true);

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
            <Image src="/icons/explorer/folder-src-open.svg" alt="" width={16} height={16} />
            Portfolio
          </p>
          <ul>
            {files.map((file) => (
              <li key={file}>
                <button
                  type="button"
                  className={file === activeFile ? "file active" : "file"}
                  onClick={() => onSelect(file)}
                >
                  <Image src={`/icons/explorer/${FILE_ICONS[file]}.svg`} alt="" width={16} height={16} />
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
