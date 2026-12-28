"use client";

import React, { useState } from "react";
import Sidebar from "./sidebar";
import Editor from "./editor";
import Navbar from "./navbar";
import { files } from "../data/portfolio";

const Workspace = () => {
  const [openFiles, setOpenFiles] = useState([files[0]]);
  const [activeFile, setActiveFile] = useState(files[0]);

  const openFile = (file) => {
    setOpenFiles((open) => (open.includes(file) ? open : [...open, file]));
    setActiveFile(file);
  };

  const closeFile = (file) => {
    const index = openFiles.indexOf(file);
    const rest = openFiles.filter((name) => name !== file);
    setOpenFiles(rest);
    // Closing the active tab moves to its neighbour
    if (file === activeFile) setActiveFile(rest[index] || rest[index - 1] || null);
  };

  return (
    <div className="workspace">
      <Sidebar activeFile={activeFile} onSelect={openFile} />
      <Editor activeFile={activeFile} onSelect={openFile}>
        <Navbar openFiles={openFiles} activeFile={activeFile} onSelect={setActiveFile} onClose={closeFile} />
      </Editor>
    </div>
  );
};

export default Workspace;
