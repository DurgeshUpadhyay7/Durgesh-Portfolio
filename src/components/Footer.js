"use client"; // Add this at the top
import React, { useEffect, useState } from "react";
import styles from "@/styles/Footer.module.css";

export default function Footer() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Create particles for footer background
    const footerParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 3 + 1,
    }));
    setParticles(footerParticles);
  }, []);

  return (
    <footer className={styles.footer}>
      {/* Particles Background */}
      <div className={styles.footerParticles}>
        {particles.map(particle => (
          <div
            key={particle.id}
            className={styles.particle}
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
          />
        ))}
      </div>

      <div className={styles.container}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>Durgesh<span>Portfolio</span></h2>
          <p>Frontend Developer | React | Next.js</p>
        </div>

        <div className={styles.contact}>
          <p>
            <a href="tel:+917275985908">📞 +91-7275985908</a>
          </p>
          <p>
            <a href="mailto:udurgesh910@gmail.com">📧 udurgesh910@gmail.com</a>
          </p>
        </div>

        <div className={styles.social}>
          <a href="https://github.com/DurgeshUpadhyay7" target="_blank" rel="noopener noreferrer">🐙</a>
          <a href="https://www.linkedin.com/in/durgeshupadhyay7" target="_blank" rel="noopener noreferrer">💼</a>
        </div>
      </div>

      <p className={styles.copy}>
        © {new Date().getFullYear()} Durgesh Upadhyay. All rights reserved.
      </p>
    </footer>
  );
}