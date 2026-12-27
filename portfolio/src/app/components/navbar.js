import React from "react";
import Image from "next/image";
import { FILE_ICONS } from "./sidebar";

const icon = (file) => (
  <Image src={`/icons/explorer/${FILE_ICONS[file]}.svg`} alt="" width={16} height={16} />
);

// Secondary navbar: the open-file tabs and the path of the active file
const Navbar = ({ openFiles, activeFile, onSelect, onClose }) => (
  <>
    <div className="tabs">
      {openFiles.map((file) => (
        <div key={file} className={file === activeFile ? "tab active" : "tab"}>
          <button type="button" className="tab-name" onClick={() => onSelect(file)}>
            {icon(file)}
            {file}
          </button>
          <button type="button" className="tab-close" onClick={() => onClose(file)} aria-label={`Close ${file}`}>
            ×
          </button>
        </div>
      ))}
    </div>
    {activeFile && (
      <div className="breadcrumbs">
        <span>Portfolio</span>
        <span>›</span>
        {icon(activeFile)}
        <span>{activeFile}</span>
      </div>
    )}
  </>
);

export default Navbar;
