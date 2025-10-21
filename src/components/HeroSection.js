// src/components/HeroSection.js
"use client";
import React from "react";
import Link from "next/link";
import styles from "@/styles/HeroSection.module.css";
import styles from "../../styles/components/HeroSection.module.css";



export default function HeroSection() {
  return (
    <section id="home" className={styles.hero}>
  <h1>Hi, I&apos;m Durgesh Upadhyay 👋</h1>
      <p>Frontend Developer | React.js | Next.js | Web Enthusiast</p>
      <div className={styles.cta}>
        <Link href="#projects" className={styles.button}>
          View My Work
        </Link>
        <Link href="#contact" className={styles.buttonOutline}>
          Contact Me
        </Link>
      </div>
    </section>
  );
}
