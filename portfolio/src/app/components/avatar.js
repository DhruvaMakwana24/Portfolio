"use client";

import React, { useEffect, useRef } from "react";

// Waist-up avatar that floats, sways, blinks and turns towards the mouse
const Avatar = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const turn = (e) => {
      ref.current.style.setProperty("--x", e.clientX / window.innerWidth - 0.5);
      ref.current.style.setProperty("--y", e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", turn);
    return () => window.removeEventListener("pointermove", turn);
  }, []);

  return (
    <div className="avatar-turn" ref={ref}>
      <svg className="avatar-float" viewBox="0 0 840 960" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Animated avatar of Dhruva">
        <image href="/avatar.webp" width="840" height="960" />
        {[[352, 241], [472, 248]].map(([x, y]) => (
          <g className="lid" key={x}>
            <ellipse cx={x} cy={y} rx="25" ry="13" fill="#b9775a" />
            <path d={`M${x - 24} ${y + 2}q24 13 48 0`} fill="none" stroke="#2a1712" strokeWidth="4" />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default Avatar;
