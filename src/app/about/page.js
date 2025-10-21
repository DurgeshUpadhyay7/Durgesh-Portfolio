"use client";

import { useState, useEffect, useRef } from 'react';
import styles from './About.module.css';

export default function About() {
  const [activeTab, setActiveTab] = useState('skills');
  const [animatedSkills, setAnimatedSkills] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [visibleProjects, setVisibleProjects] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorBlink, setCursorBlink] = useState(true);
  const sectionRef = useRef(null);
  const projectsRef = useRef(null);
  const statsRef = useRef(null);

  const typingRoles = [
    "Full-Stack Developer",
    "Next.js Specialist", 
    "React Enthusiast",
    "UI/UX Designer",
    "Problem Solver"
  ];

  const skills = [
    { name: 'Next.js', level: 90, category: 'frontend', color: '#000000', icon: '▲' },
    { name: 'React.js', level: 85, category: 'frontend', color: '#61DAFB', icon: '⚛️' },
    { name: 'JavaScript', level: 88, category: 'frontend', color: '#F7DF1E', icon: '🟨' },
    { name: 'HTML5', level: 95, category: 'frontend', color: '#E34F26', icon: '🌐' },
    { name: 'CSS3', level: 90, category: 'frontend', color: '#1572B6', icon: '🎨' },
    { name: 'TypeScript', level: 50, category: 'frontend', color: '#3178C6', icon: '📘' },
    { name: 'Tailwind CSS', level: 65, category: 'frontend', color: '#06B6D4', icon: '💨' },
    { name: 'MongoDB', level: 75, category: 'backend', color: '#47A248', icon: '🍃' },
    { name: 'Python', level: 65, category: 'backend', color: '#3776AB', icon: '🐍' },
    { name: 'Node.js', level: 38, category: 'backend', color: '#339933', icon: '📦' },
    { name: 'Express.js', level: 45, category: 'backend', color: '#000000', icon: '🚂' },
    { name: 'Git/GitHub', level: 85, category: 'tools', color: '#F05032', icon: '🐙' }
  ];

  const projects = [
    {
      name: "Repair Center Website",
      description: "Professional service website for repair center with booking system, customer management and service tracking built with Next.js",
      tech: ["Next.js", "React", "CSS3", "JavaScript", "API Integration"],
      github: "https://github.com/DurgeshUpadhyay7/repair-center-website",
      demo: "#",
      icon: "🔧",
      features: ["Service Booking System", "Responsive Design", "Customer Dashboard", "Real-time Updates"],
      technologies: "Next.js, React, CSS3, JavaScript",
      status: "completed"
    },
    {
      name: "Real Estate Project",
      description: "Modern property listing platform with advanced search filters, property management and interactive maps using React ecosystem",
      tech: ["React.js", "JavaScript", "CSS3", "API Integration", "State Management"],
      github: "https://github.com/DurgeshUpadhyay7/Real-Estate-Project-",
      demo: "#",
      icon: "🏠",
      features: ["Advanced Property Search", "Filter System", "Modern UI/UX", "Interactive Maps"],
      technologies: "React.js, JavaScript, CSS3, APIs",
      status: "completed"
    },
    {
      name: "Weather Report App",
      description: "Real-time weather forecasting application with location detection, detailed forecasts and beautiful UI using React and Weather API",
      tech: ["React", "JavaScript", "Weather API", "CSS3", "Geolocation API"],
      github: "https://github.com/DurgeshUpadhyay7/Weather-Report",
      demo: "#",
      icon: "☁️",
      features: ["Live Weather Updates", "Location Detection", "5-Day Forecast", "Beautiful UI"],
      technologies: "React, JavaScript, Weather API, CSS3",
      status: "completed"
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: '15+', icon: '🚀', description: 'Successful Projects' },
    { label: 'GitHub Repositories', value: '20+', icon: '🐙', description: 'Open Source Contributions' },
    { label: 'Technologies Used', value: '12+', icon: '⚡', description: 'Tech Stack' },
    { label: 'Code Commits', value: '200+', icon: '💻', description: 'Total Commits' }
  ];

  // Typing effect
  useEffect(() => {
    const currentRole = typingRoles[typingIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypingText(currentRole.substring(0, typingText.length + 1));
        
        if (typingText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setTypingText(currentRole.substring(0, typingText.length - 1));
        
        if (typingText === '') {
          setIsDeleting(false);
          setTypingIndex((prev) => (prev + 1) % typingRoles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, typingIndex, typingRoles]);

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorBlink(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target === sectionRef.current) {
              setAnimatedSkills(true);
            }
            if (entry.target === projectsRef.current) {
              setIsVisible(true);
              // Stagger project animations
              projects.forEach((_, index) => {
                setTimeout(() => {
                  setVisibleProjects(prev => [...prev, index]);
                }, index * 200);
              });
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (projectsRef.current) observer.observe(projectsRef.current);

    return () => observer.disconnect();
  }, [projects.length]);

  // Counter animation for stats
  useEffect(() => {
    const counters = document.querySelectorAll(`.${styles.statNumber}`);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.textContent);
          const duration = 2000;
          const step = target / (duration / 16);
          
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target + '+';
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current) + '+';
            }
          }, 16);
          
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
    
    return () => observer.disconnect();
  }, []);

  // Interactive background gradient
  const gradientStyle = {
    background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
                 rgba(124, 58, 237, 0.15) 0%, 
                 rgba(255, 255, 255, 0) 50%)`
  };

  const filteredSkills = skills.filter(skill => 
    activeTab === 'all' || skill.category === activeTab
  );

  // Enhanced button click handler with ripple effect
  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add(styles.ripple);

    const ripple = button.getElementsByClassName(styles.ripple)[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  const handleButtonClick = (e, action) => {
    createRipple(e);
    if (action === 'contact') {
      // Handle contact action
      window.location.href = '/contact';
    } else if (action === 'demo') {
      // Handle demo action
      console.log('Demo button clicked');
    }
  };

  // Particle effect for background
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const initialParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
    }));
    setParticles(initialParticles);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: (particle.x + particle.speedX + 100) % 100,
        y: (particle.y + particle.speedY + 100) % 100,
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      {/* Animated Background Elements */}
      <div className={styles.animatedBackground}>
        <div className={styles.floatingShape}></div>
        <div className={styles.floatingShape}></div>
        <div className={styles.floatingShape}></div>
      </div>

      {/* Animated Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.id * 0.1}s`
          }}
        />
      ))}

      {/* Interactive Gradient */}
      <div className={styles.interactiveGradient} style={gradientStyle}></div>

      <div className={styles.wrapper}>
        
        {/* Enhanced Header Section */}
        <div className={styles.header}>
          <div className={styles.profileBadge}>
            <div className={styles.avatar}>
              <span>👨‍💻</span>
              <div className={styles.avatarGlow}></div>
            </div>
            <div className={styles.status}>
              <span className={styles.statusDot}></span>
              <span className={styles.statusText}>Available for work</span>
            </div>
          </div>

          <h1 className={styles.title}>
            About <span className={styles.highlight}>Durgesh</span>
          </h1>
          
          <div className={styles.typingContainer}>
            <span className={styles.typingText}>
              {typingText}
              <span className={`${styles.cursor} ${cursorBlink ? styles.blink : ''}`}>|</span>
            </span>
          </div>

          <p className={styles.subtitle}>
            Full-stack developer specializing in <span className={styles.highlight}>Next.js</span> and <span className={styles.highlight}>React.js</span> applications. 
            Passionate about building modern, interactive web experiences with cutting-edge technologies.
          </p>
        </div>

        {/* Enhanced Stats Section */}
        <div ref={statsRef} className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className={styles.statCard}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statDescription}>{stat.description}</div>
              <div className={styles.statGlow}></div>
            </div>
          ))}
        </div>

        {/* Enhanced Skills Section */}
        <div ref={sectionRef} className={styles.skillsSection}>
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          
          <div className={styles.tabsContainer}>
            {['all', 'frontend', 'backend', 'tools'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${styles.tabButton} ${
                  activeTab === tab ? styles.tabActive : styles.tabInactive
                }`}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <span className={styles.tabIndicator}></span>
              </button>
            ))}
          </div>

          <div className={styles.skillsList}>
            {filteredSkills.map((skill, index) => (
              <div 
                key={skill.name} 
                className={styles.skillItem}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(15px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div className={styles.skillHeader}>
                  <div className={styles.skillInfo}>
                    <div 
                      className={styles.skillDot}
                      style={{ backgroundColor: skill.color }}
                    ></div>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillIcon}>{skill.icon}</span>
                  </div>
                  <span className={styles.skillLevel}>{skill.level}%</span>
                </div>
                <div className={styles.skillBar}>
                  <div
                    className={styles.skillProgress}
                    style={{
                      width: animatedSkills ? `${skill.level}%` : '0%',
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                      boxShadow: `0 0 20px ${skill.color}40`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Projects Section */}
        <div ref={projectsRef} className={styles.projectsSection}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          
          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <div 
                key={project.name} 
                className={`${styles.projectCard} ${
                  visibleProjects.includes(index) ? styles.projectVisible : ''
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                }}
              >
                {/* Project Status Badge */}
                <div className={styles.projectBadge}>
                  <span className={styles.badgeDot}></span>
                  {project.status}
                </div>

                {/* Project Header */}
                <div className={styles.projectHeader}>
                  <div className={styles.projectHeaderContent}>
                    <div 
                      className={styles.projectIcon}
                      style={{ 
                        background: `linear-gradient(135deg, ${skills[index % skills.length].color}20, ${skills[index % skills.length].color}40)`
                      }}
                    >
                      {project.icon}
                    </div>
                    <div>
                      <h3 className={styles.projectTitle}>{project.name}</h3>
                      <div className={styles.techUsed}>
                        <small>Built with: {project.technologies}</small>
                      </div>
                    </div>
                  </div>
                  <p className={styles.projectDescription}>
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className={styles.projectTech}>
                  <h4 className={styles.featuresTitle}>Technologies Used</h4>
                  <div className={styles.techTags}>
                    {project.tech.map(tech => (
                      <span 
                        key={tech} 
                        className={styles.techTag}
                        style={{
                          borderColor: skills.find(s => s.name.includes(tech.split('.')[0]))?.color || '#7c3aed'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className={styles.projectFeatures}>
                  <h4 className={styles.featuresTitle}>Key Features</h4>
                  <ul className={styles.featuresList}>
                    {project.features.map((feature, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        <div 
                          className={styles.featureDot}
                          style={{ backgroundColor: skills[index % skills.length].color }}
                        ></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className={styles.projectActions}>
                  <div className={styles.actionButtons}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.actionButton} ${styles.codeButton}`}
                      onClick={(e) => createRipple(e)}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-3px) scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)';
                      }}
                    >
                      <span className={styles.btnIcon}>📂</span>
                      <span className={styles.btnText}>View Code</span>
                      <div className={styles.btnShine}></div>
                    </a>
                    <button 
                      className={`${styles.actionButton} ${styles.demoButton}`}
                      onClick={(e) => handleButtonClick(e, 'demo')}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-3px) scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)';
                      }}
                    >
                      <span className={styles.btnIcon}>🌐</span>
                      <span className={styles.btnText}>Live Demo</span>
                      <div className={styles.btnShine}></div>
                    </button>
                  </div>
                </div>

                {/* Project Hover Effect */}
                <div 
                  className={styles.projectHover}
                  style={{
                    background: `radial-gradient(circle at center, ${skills[index % skills.length].color}15, transparent 70%)`
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Tech Stack Overview */}
        <div className={styles.techStack}>
          <div className={styles.techBackground}></div>
          <h2 className={styles.sectionTitle}>My Tech Stack</h2>
          <div className={styles.techGrid}>
            {skills.map((skill, index) => (
              <div 
                key={skill.name} 
                className={styles.techItem}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-15px) scale(1.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                }}
              >
                <div 
                  className={styles.techIcon} 
                  style={{ 
                    color: skill.color,
                    background: `linear-gradient(135deg, ${skill.color}20, ${skill.color}40)`,
                    border: `2px solid ${skill.color}30`
                  }}
                >
                  {skill.icon}
                </div>
                <span className={styles.techName}>{skill.name}</span>
                <div className={styles.techProgressBar}>
                  <div 
                    className={styles.techProgress}
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.color,
                      boxShadow: `0 0 15px ${skill.color}`
                    }}
                  ></div>
                </div>
                <div className={styles.techTooltip}>
                  Proficiency: {skill.level}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            Interested in collaborating on exciting projects? Let's create something amazing together!
          </p>
          <div className={styles.ctaButtons}>
            <a
              href="https://github.com/DurgeshUpadhyay7"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.ctaButton} ${styles.githubButton}`}
              onClick={(e) => createRipple(e)}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
              }}
            >
              <span className={styles.btnIcon}>🐙</span>
              <span className={styles.btnText}>Explore GitHub</span>
              <div className={styles.btnShine}></div>
            </a>
            <button 
              className={`${styles.ctaButton} ${styles.contactButton}`}
              onClick={(e) => handleButtonClick(e, 'contact')}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
              }}
            >
              <span className={styles.btnIcon}>💬</span>
              <span className={styles.btnText}>Get In Touch</span>
              <div className={styles.btnShine}></div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}