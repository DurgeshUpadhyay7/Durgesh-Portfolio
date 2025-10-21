// components/SkillCard.js
"use client";
import React from "react";
import Image from "next/image";
import styles from "@/styles/SkillCard.module.css";

export default function SkillCard({ skill }) {
  const { name, logo, level } = skill; // level could be Beginner, Intermediate, Advanced

  return (
    <div className={styles.card}>
      <div className={styles.logoWrapper}>
        <Image src={logo} alt={name} width={50} height={50} />
      </div>
      <h4>{name}</h4>
      {level && <p className={styles.level}>{level}</p>}
    </div>
  );
}
