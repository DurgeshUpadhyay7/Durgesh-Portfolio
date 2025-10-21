// components/ProjectCard.js
"use client";
import React from "react";
import Image from "next/image";
import styles from "@/styles/ProjectCard.module.css";

export default function ProjectCard({ project }) {
  const { title, description, image, github, liveDemo, techStack } = project;

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image src={image} alt={title} width={500} height={300} className={styles.image} />
      </div>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
        {techStack && (
          <div className={styles.techStack}>
            {techStack.map((tech, index) => (
              <span key={index}>{tech}</span>
            ))}
          </div>
        )}
        <div className={styles.links}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {liveDemo && (
            <a href={liveDemo} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
