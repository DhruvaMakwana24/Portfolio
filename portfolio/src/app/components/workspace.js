"use client";

import React, { useState } from "react";
import Sidebar from "./sidebar";
import Editor from "./editor";
import { files } from "../data/portfolio";

const Workspace = () => {
  const [activeFile, setActiveFile] = useState(files[0]);

  return (
    <div className="workspace">
      <Sidebar activeFile={activeFile} onSelect={setActiveFile} />
      <Editor activeFile={activeFile} />
    </div>
  );
};

export default Workspace;
