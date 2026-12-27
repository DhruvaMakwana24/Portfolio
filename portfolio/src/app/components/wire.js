import React from "react";

const { sin, cos, PI, sqrt } = Math;

// Each shape maps (u, v) from 0..1 to a 3D point [x, y, z]; y points up.
const ring = (r, a, y) => [r * cos(a), y, r * sin(a)];
const SHAPES = [
  (u, v) => ring(1.3 * sin(v * PI / 2), u * 2 * PI, 0.9 * cos(v * PI / 2) - 0.35), // dome
  (u, v) => ring(1 + 0.4 * cos(v * 2 * PI), u * 2 * PI, 0.4 * sin(v * 2 * PI)), // torus
  (u, v) => [2.6 * u - 1.3, 0.3 * sin(u * 3 * PI) * cos(v * 2 * PI), 2 * v - 1], // waves
  (u, v) => ring(0.2 + 1.1 * v * v, u * 2 * PI, 1.2 * v - 0.6), // funnel
  (u, v) => ring(sin(v * PI), u * 2 * PI, 0.8 * cos(v * PI)), // globe
  (u, v) => [2.4 * u - 1.2, 0.7 * ((2 * u - 1) ** 2 - (2 * v - 1) ** 2), 2 * v - 1], // saddle
  (u, v) => ring(0.5 + 0.4 * cos(v * 4 * PI), u * 2 * PI, 1.4 * v - 0.7), // vase
  (u, v) => {
    const x = 2.6 * u - 1.3, z = 2.6 * v - 1.3;
    const d = sqrt(x * x + z * z);
    return [x, 0.4 * cos(d * 6) / (1 + d), z]; // ripple
  },
];

const project = ([x, y, z]) =>
  `${(150 + 90 * x).toFixed(1)},${(75 + 32 * z - 65 * y).toFixed(1)}`;

const line = (n, fn) => Array.from({ length: n + 1 }, (_, i) => project(fn(i / n))).join(" ");

const Wire = ({ index }) => {
  const shape = SHAPES[index % SHAPES.length];
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true">
      {Array.from({ length: 13 }, (_, i) => (
        <polyline key={`v${i}`} points={line(48, (u) => shape(u, i / 12))} />
      ))}
      {Array.from({ length: 25 }, (_, i) => (
        <polyline key={`u${i}`} points={line(24, (v) => shape(i / 24, v))} />
      ))}
    </svg>
  );
};

export default Wire;
