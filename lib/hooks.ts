"use client";
import { useState, useEffect } from "react";
import { useSpring } from "framer-motion";

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) =>
      setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return position;
}

export function useScrolled(threshold = 50): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);

  return scrolled;
}

export function useSpringCursor(offsetX = 200, offsetY = 200) {
  const mouse = useMousePosition();
  const cfg   = { damping: 25, stiffness: 150 };
  const x     = useSpring(mouse.x - offsetX, cfg);
  const y     = useSpring(mouse.y - offsetY, cfg);

  useEffect(() => { x.set(mouse.x - offsetX); }, [mouse.x, x, offsetX]);
  useEffect(() => { y.set(mouse.y - offsetY); }, [mouse.y, y, offsetY]);

  return { x, y };
}
