"use client";

import { useEffect, useRef, useState } from "react";
import { PiggyBank, Wallet } from "lucide-react";

const screens = [
  ["beranda", "Beranda"],
  ["transaksi", "Transaksi"],
  ["statistik", "Statistik"],
  ["asisten", "Asisten"],
];

export default function Phone3D() {
  const root = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const s = useRef({ x: -6, y: -22, vy: 0, px: 0, py: 0, drag: false, last: 0 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) io.observe(root.current);
    const loop = (t: number) => {
      const v = s.current;
      if (visible && rig.current) {
        if (!v.drag) {
          v.y += v.vy;
          v.vy *= 0.93;
          // setelah dilepas, kembali pelan ke sisi depan terdekat
          if (t - v.last > 1200) {
            const home = Math.round(v.y / 360) * 360 - 18 + (calm ? 0 : Math.sin(t / 1600) * 14);
            v.y += (home - v.y) * 0.035;
            v.x += (-6 - v.x) * 0.05;
          }
        }
        const lift = calm ? 0 : Math.sin(t / 1100) * 9;
        rig.current.style.transform = `translateY(${lift}px) rotateX(${v.x}deg) rotateY(${v.y}deg)`;
        root.current?.style.setProperty("--glare", `${50 + Math.sin((v.y * Math.PI) / 180) * 90}%`);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, []);

  const release = () => { s.current.drag = false; s.current.last = performance.now(); };

  return (
    <div className="hero-visual p3d" ref={root}>
      <div
        className="p3d-stage"
        tabIndex={0}
        role="group"
        aria-label="Model 3D ponsel. Geser atau pakai tombol panah untuk memutar."
        onPointerDown={(e) => {
          Object.assign(s.current, { drag: true, px: e.clientX, py: e.clientY, vy: 0 });
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const v = s.current;
          if (!v.drag) return;
          v.vy = (e.clientX - v.px) * 0.45;
          v.y += v.vy;
          v.x = Math.max(-30, Math.min(30, v.x - (e.clientY - v.py) * 0.25));
          v.px = e.clientX; v.py = e.clientY;
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          s.current.y += e.key === "ArrowLeft" ? -30 : 30;
          s.current.last = performance.now();
        }}
      >
        <div className="p3d-rig" ref={rig}>
          {Array.from({ length: 13 }, (_, i) => (
            <i className="p3d-edge" key={i} style={{ transform: `translateZ(${i - 6}px)` }} />
          ))}
          <div className="p3d-face p3d-front">
            {screens.map(([file, name], i) => (
              <img key={file} src={`/screens/${file}.webp`} alt={i === active ? `Halaman ${name} SakuRapi` : ""} className={i === active ? "on" : ""} draggable={false} />
            ))}
            <span className="p3d-glare" />
          </div>
          <div className="p3d-face p3d-rear"><Wallet size={54} /><b>SakuRapi</b><span className="p3d-lens" /></div>
        </div>
      </div>

      {["c1", "c2", "c3"].map((c) => (
        <div className={`coin ${c}`} key={c} aria-hidden="true">
          <div>{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ transform: `translateZ(${i - 3}px)` }}>Rp</i>)}</div>
        </div>
      ))}
      <div className="p3d-shadow" aria-hidden="true" />
      <div className="p3d-tabs">
        {screens.map(([file, name], i) => (
          <button key={file} aria-pressed={i === active} onClick={() => { setActive(i); s.current.last = 0; }}>{name}</button>
        ))}
      </div>
      <p className="p3d-hint"><PiggyBank size={14} /> Geser ponsel untuk memutarnya</p>
    </div>
  );
}
