"use client";

import { useEffect, useState } from "react";
import styles from "./StickyHeader.module.css";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 16 16 4M6 4h10v10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 8);
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`${styles.header}${scrolled ? ` ${styles.scrolled}` : ""}`}
      id="top"
    >
      <div className={styles.inner}>
        <a
          href="#top"
          className={styles.wordmark}
          aria-label="Nikhil Prajith Kumar, back to top"
        >
          <span className={styles.brandMark} aria-hidden="true">
            n<span>✳</span>
          </span>
          <span className={styles.brandText}>
            nikhil prajith
            <br />
            <small>software engineer</small>
          </span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className={styles.contact}>
            Let&apos;s talk <ArrowIcon />
          </a>
        </nav>
      </div>
      <div
        className={styles.progress}
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
