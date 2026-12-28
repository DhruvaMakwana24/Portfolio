"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const Avatar = () => {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the name behind stays visible
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    box.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0.1, 8.6);

    const mat = (color, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough });
    const skin = mat("#b9785a"), hair = mat("#17100f", 0.45), top = mat("#0a0f1c"),
      neon = new THREE.MeshBasicMaterial({ color: "#00e5ff" }), white = mat("#ffffff", 0.3),
      iris = mat("#241208", 0.2), lip = mat("#9c3b4b"), silver = mat("#cfd8e3", 0.25);
    const add = (parent, geo, material, [x, y, z], [sx, sy, sz] = [1, 1, 1]) => {
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      parent.add(mesh);
      return mesh;
    };
    const ball = (r) => new THREE.SphereGeometry(r, 48, 32);

    const body = new THREE.Group();
    const head = new THREE.Group();
    scene.add(body);
    body.add(head);
    head.position.y = 0.35;

    // shoulders and neck
    add(body, ball(1.25), top, [0, -1.95, -0.1], [1.15, 1, 0.65]);
    add(body, new THREE.CylinderGeometry(0.27, 0.32, 0.7, 32), skin, [0, -0.6, 0]);
    add(body, new THREE.TorusGeometry(0.42, 0.035, 12, 60), neon, [0, -0.82, 0.05]).rotation.x = Math.PI / 2.2;

    // head and hair
    add(head, ball(0.92), skin, [0, 0.15, 0], [0.94, 1.05, 0.92]);
    add(head, new THREE.SphereGeometry(1.02, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, [0, 0.3, -0.06], [1, 1.02, 1]).rotation.x = -0.42;
    add(head, ball(1), hair, [0, -0.1, -0.45], [1.1, 1.35, 0.7]);
    [-1, 1].forEach((s) => {
      add(head, new THREE.CapsuleGeometry(0.28, 1.5, 12, 24), hair, [s * 0.86, -0.55, -0.2]).rotation.z = s * 0.12;
      add(head, ball(0.55), hair, [s * 0.42, 0.93, 0.34], [1.15, 0.45, 0.8]).rotation.z = -s * 0.45;
      add(head, new THREE.TorusGeometry(0.09, 0.025, 10, 30), silver, [s * 0.9, -0.28, 0.2]);
      add(head, new THREE.ConeGeometry(0.12, 0.22, 20), silver, [s * 0.9, -0.48, 0.2]);
    });

    // face
    const eyes = [-1, 1].map((s) => {
      const eye = new THREE.Group();
      eye.position.set(s * 0.32, 0.17, 0.8);
      head.add(eye);
      add(eye, ball(0.13), white, [0, 0, 0], [1.1, 1, 0.55]);
      add(eye, ball(0.075), iris, [0, 0, 0.065], [1, 1, 0.5]);
      add(eye, ball(0.022), neon, [0.03, 0.03, 0.105]);
      add(head, new THREE.CapsuleGeometry(0.028, 0.24, 8, 12), hair, [s * 0.33, 0.45, 0.82]).rotation.z = Math.PI / 2 - s * 0.1;
      add(head, new THREE.TorusGeometry(0.235, 0.027, 12, 48), neon, [s * 0.32, 0.17, 0.95], [1.12, 0.92, 1]);
      return eye;
    });
    add(head, new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), neon, [0, 0.2, 0.96]).rotation.z = Math.PI / 2;
    add(head, ball(0.095), skin, [0, -0.06, 0.86], [1, 0.9, 1]);
    add(head, new THREE.TorusGeometry(0.22, 0.04, 12, 40, Math.PI), lip, [0, -0.22, 0.79]).rotation.z = Math.PI;

    scene.add(new THREE.HemisphereLight("#ffffff", "#1b2740", 1.6));
    const key = new THREE.DirectionalLight("#fff1e6", 1.8);
    key.position.set(2, 3, 5);
    const rim = new THREE.DirectionalLight("#00e5ff", 2.4);
    rim.position.set(-4, 1, -2);
    scene.add(key, rim);

    const mouse = { x: 0, y: 0 };
    const move = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move);
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = box;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const watcher = new ResizeObserver(resize);
    watcher.observe(box);
    resize();

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setAnimationLoop((time) => {
      const t = still ? 0 : time / 1000;
      body.position.y = Math.sin(t * 1.6) * 0.05;
      head.rotation.y += (mouse.x * 0.8 + Math.sin(t * 0.7) * 0.1 - head.rotation.y) * 0.06;
      head.rotation.x += (mouse.y * 0.35 - head.rotation.x) * 0.06;
      head.rotation.z = Math.sin(t * 0.9) * 0.04;
      const blink = t % 4 > 3.85 ? 0.1 : 1;
      eyes.forEach((eye) => (eye.scale.y = blink));
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      watcher.disconnect();
      window.removeEventListener("pointermove", move);
      scene.traverse((o) => o.geometry?.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero-avatar" ref={ref} role="img" aria-label="Animated 3D avatar of Dhruva" />;
};

export default Avatar;
