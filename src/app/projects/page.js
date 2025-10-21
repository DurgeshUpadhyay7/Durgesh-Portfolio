"use client";
import { useState, useEffect } from "react";
import styles from "@/styles/Projects.module.css";
import Image from "next/image";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  const projects = [
    {
      title: "Real Estate Website",
      description:
        "A modern real estate platform built with Next.js featuring property search, filters, location-based search, and interactive image galleries. Includes user authentication and admin dashboard.",
      image: "/projects/real-estate.jpg",
      github: "https://github.com/DurgeshUpadhyay7/Real-Estate-Project-",
      demo: "https://real-estate-project.vercel.app/",
      tech: ["Next.js", "React", "CSS Modules", "Firebase", "JavaScript"],
      category: "frontend",
      featured: true
    },
    {
      title: "Repair Center Website",
      description:
        "A comprehensive service center website with product listings, service inquiry forms, appointment booking, and admin dashboard for managing repair orders and customer queries.",
      image: "/projects/repair-center.jpg",
      github: "https://github.com/DurgeshUpadhyay7/repair-center-website",
      demo: "https://repair-center.vercel.app/",
      tech: ["React", "Next.js", "Firebase", "TailwindCSS", "JavaScript"],
      category: "frontend",
      featured: true
    },
    {
      title: "Weather Report App",
      description:
        "Real-time weather forecasting application with location detection, 5-day forecasts, and beautiful UI. Features geolocation API integration and responsive design.",
      image: "/projects/weather-app.jpg",
      github: "https://github.com/DurgeshUpadhyay7/Weather-Report",
      demo: "https://weather-report-app.vercel.app/",
      tech: ["React", "JavaScript", "Weather API", "CSS3", "Geolocation API"],
      category: "frontend",
      featured: true
    },
    {
      title: "InsureBazaar Clone",
      description:
        "A responsive insurance website clone with dynamic content, user authentication, and policy comparison features. Built to practice advanced React concepts.",
      image: "/projects/insurebazaar.jpg",
      github: "https://github.com/DurgeshUpadhyay7/InsureBazaar-",
      demo: "",
      tech: ["React", "CSS Modules", "JavaScript", "API Integration"],
      category: "frontend",
      featured: false
    },
    {
      title: "E-commerce Platform",
      description:
        "Full-stack e-commerce solution with product catalog, shopping cart, user authentication, and payment integration. Features admin panel for inventory management.",
      image: "/projects/ecommerce.jpg",
      github: "https://github.com/DurgeshUpadhyay7/Ecommerce-Platform",
      demo: "",
      tech: ["Next.js", "MongoDB", "Node.js", "Stripe", "TailwindCSS"],
      category: "fullstack",
      featured: false
    },
    {
      title: "Task Management App",
      description:
        "Productivity application with task creation, categorization, progress tracking, and team collaboration features. Includes drag-and-drop functionality.",
      image: "/projects/task-manager.jpg",
      github: "https://github.com/DurgeshUpadhyay7/Task-Manager",
      demo: "",
      tech: ["React", "Firebase", "Material-UI", "JavaScript"],
      category: "frontend",
      featured: false
    }
  ];

  const filters = [
    { name: "All", value: "all" },
    { name: "Featured", value: "featured" },
    { name: "Frontend", value: "frontend" },
    { name: "Full Stack", value: "fullstack" }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === "all") return true;
    if (activeFilter === "featured") return project.featured;
    return project.category === activeFilter;
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={`${styles.projectsSection} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.header}>
          <h1 className={styles.heading}>
            My <span className={styles.highlight}>Projects</span>
          </h1>
          <p className={styles.subtitle}>
            Here are some of my recent works that showcase my skills in{" "}
            <span className={styles.techHighlight}>React</span>,{" "}
            <span className={styles.techHighlight}>Next.js</span>, and modern web technologies.
            Built with passion and attention to detail.
          </p>
        </div>

        {/* Stats Bar */}
        <div className={styles.statsBar}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{projects.length}+</span>
            <span className={styles.statLabel}>Projects</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{projects.filter(p => p.featured).length}</span>
            <span className={styles.statLabel}>Featured</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{projects.filter(p => p.demo).length}</span>
            <span className={styles.statLabel}>Live Demos</span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`${styles.filterBtn} ${
                activeFilter === filter.value ? styles.active : ""
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className={`${styles.card} ${project.featured ? styles.featured : ""}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image with Overlay */}
              <div className={styles.imageContainer}>
                <Image
                  src={project.image}
                  alt={project.title}
                  className={styles.image}
                  width={500}
                  height={300}
                  onError={(e) => {
                    e.target.src = '/projects/project-placeholder.jpg';
                  }}
                />
                <div className={styles.overlay}>
                  <div className={styles.overlayContent}>
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.demoBtn}
                      >
                        🌐 Live Demo
                      </a>
                    )}
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.codeBtn}
                    >
                      📂 View Code
                    </a>
                  </div>
                </div>
                {project.featured && (
                  <div className={styles.featuredBadge}>
                    ⭐ Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className={styles.content}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>

                {/* Tech Stack */}
                <div className={styles.tech}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className={styles.links}>
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.demoLink}
                    >
                      <span>🌐</span>
                      Live Demo
                    </a>
                  )}
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.githubLink}
                  >
                    <span>📂</span>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔍</div>
            <h3>No projects found</h3>
            <p>Try selecting a different filter to see more projects.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className={styles.ctaSection}>
          <h2>Like what you see?</h2>
          <p>Let's work together to bring your ideas to life!</p>
          <div className={styles.ctaButtons}>
            <a href="/contact" className={styles.ctaPrimary}>
              Start a Project
            </a>
            <a 
              href="https://github.com/DurgeshUpadhyay7" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
            >
              View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}