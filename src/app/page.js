"use client";
import React, { useState, useEffect } from "react";
import styles from "@/styles/Home.module.css";

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorBlink, setCursorBlink] = useState(true);
  const [activeTech, setActiveTech] = useState(null);
  const [floatingElements, setFloatingElements] = useState([]);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  const roles = ["Frontend Developer", "React Enthusiast", "Next.js Developer", "UI/UX Lover"];

  // Client-side detection - FIX FOR HYDRATION
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorBlink(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Initialize particles and floating elements - CLIENT ONLY
  useEffect(() => {
    if (!isClient) return;

    const initialParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.6 + 0.2,
    }));

    const initialFloatingElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      type: i % 3,
      speed: Math.random() * 0.3 + 0.1,
      rotation: Math.random() * 360,
    }));

    setParticles(initialParticles);
    setFloatingElements(initialFloatingElements);
    
    // Staggered appearance
    setTimeout(() => setIsVisible(true), 100);
  }, [isClient]);

  // Animate particles with mouse interaction
  useEffect(() => {
    if (!isClient) return;

    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => {
        // Mouse attraction effect
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let newSpeedX = particle.speedX;
        let newSpeedY = particle.speedY;
        
        if (distance < 20) {
          newSpeedX += dx * 0.01;
          newSpeedY += dy * 0.01;
        }
        
        return {
          ...particle,
          x: (particle.x + newSpeedX + 100) % 100,
          y: (particle.y + newSpeedY + 100) % 100,
          speedX: newSpeedX * 0.99, // friction
          speedY: newSpeedY * 0.99,
        };
      }));
    }, 50);

    return () => clearInterval(interval);
  }, [mousePosition, isClient]);

  // Animate floating elements
  useEffect(() => {
    if (!isClient) return;

    const interval = setInterval(() => {
      setFloatingElements(prev => prev.map(element => ({
        ...element,
        y: (element.y - element.speed + 100) % 100,
        rotation: element.rotation + element.speed,
      })));
    }, 100);

    return () => clearInterval(interval);
  }, [isClient]);

  // Enhanced typewriter effect with variable speed
  useEffect(() => {
    const currentRole = roles[loopNum % roles.length];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
        
        // Speed up typing
        if (currentIndex < currentRole.length * 0.7) {
          setTypingSpeed(100);
        } else {
          setTypingSpeed(150); // Slow down near completion
        }
        
        if (currentIndex === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, currentIndex - 1));
        setCurrentIndex(prev => prev - 1);
        setTypingSpeed(50); // Fast deleting
        
        if (currentIndex === 0) {
          setIsDeleting(false);
          setLoopNum(prev => prev + 1);
          setTypingSpeed(100);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, loopNum, roles, typingSpeed]);

  // Enhanced mouse move effect
  useEffect(() => {
    if (!isClient) return;

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isClient]);

  // Enhanced counter animation with progress bars
  useEffect(() => {
    if (!isClient) return;

    const counters = document.querySelectorAll(`.${styles.statNumber}`);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = +counter.getAttribute('data-target');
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

          // Animate progress bar
          const progressBar = counter.closest(`.${styles.statItem}`)?.querySelector(`.${styles.statProgress}`);
          if (progressBar) {
            progressBar.style.width = '100%';
          }
          
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.3 });
    
    counters.forEach(counter => observer.observe(counter));
    
    return () => observer.disconnect();
  }, [isClient]);

  // Interactive background gradient with multiple layers - CLIENT ONLY
  const gradientStyle = isClient ? {
    background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
                 rgba(120, 119, 198, 0.4) 0%, 
                 rgba(255, 255, 255, 0) 50%),
                 radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, 
                 rgba(255, 119, 198, 0.2) 0%, 
                 rgba(255, 255, 255, 0) 30%)`
  } : {};

  const techStack = [
    { name: "React", icon: "⚛️", color: "#61DAFB", level: 90 },
    { name: "Next.js", icon: "▲", color: "#000000", level: 85 },
    { name: "JavaScript", icon: "🟨", color: "#F7DF1E", level: 88 },
    { name: "HTML5", icon: "🌐", color: "#E34F26", level: 95 },
    { name: "CSS3", icon: "🎨", color: "#1572B6", level: 92 },
    { name: "MongoDB", icon: "🍃", color: "#47A248", level: 75 },
    { name: "Python", icon: "🐍", color: "#3776AB", level: 80 },
    { name: "Node.js", icon: "📦", color: "#339933", level: 78 }
  ];

  const socialLinks = [
    { name: "GitHub", icon: "🐙", url: "https://github.com/DurgeshUpadhyay7", color: "#333" },
    { name: "LinkedIn", icon: "💼", url: "https://linkedin.com/in/durgesh-coder", color: "#0077b5" },
    { name: "Twitter", icon: "🐦", url: "https://x.com/7pandit_durgesh", color: "#1da1f2" },
    { name: "Email", icon: "📧", url: "mailto:Udurgesh910@gmail.com", color: "#ea4335" }
  ];

  const stats = [
    { target: 15, label: "Projects Built", icon: "🚀", description: "Completed Projects" },
    { target: 3, label: "Months Experience", icon: "💼", description: "Professional Journey" },
    { target: 20, label: "GitHub Repos", icon: "🐙", description: "Open Source Contributions" },
    { target: 10, label: "Technologies", icon: "⚡", description: "Tech Stack Mastery" }
  ];

  const floatingShapes = ['◰', '◳', '◆', '◈', '⭐', '✦'];

  // Fixed code lines with deterministic positions - NO RANDOM VALUES
  const codeLines = [
    { text: "// function createAmazingWebsites() {", left: 5 },
    { text: "// const passion = 'coding';", left: 15 },
    { text: "// import { creativity } from 'skills';", left: 25 },
    { text: "// export default Portfolio;", left: 35 },
    { text: "// return innovativeSolutions;", left: 45 },
    { text: "// <div className='success'>", left: 55 },
    { text: "// <span>Hello World!</span>", left: 65 },
    { text: "// function buildFuture() {", left: 75 },
    { text: "// const dreams = 'reality';", left: 85 },
    { text: "// import { dedication } from 'mindset';", left: 10 },
    { text: "// export const achievements;", left: 20 },
    { text: "// return greatProjects;", left: 30 },
    { text: "// <div className='excellence'>", left: 40 },
    { text: "// <span>Code & Create</span>", left: 50 },
    { text: "// function innovate() {", left: 60 },
    { text: "// const vision = 'clarity';", left: 70 },
    { text: "// import { persistence } from 'values';", left: 80 },
    { text: "// export const results;", left: 90 },
    { text: "// return qualityWork;", left: 5 },
    { text: "// <div className='masterpiece'>", left: 15 }
  ];

  return (
    <section className={`${styles.home} ${isVisible ? styles.visible : ''}`}>
      {/* Enhanced Animated Particles - CLIENT ONLY */}
      {isClient && particles.map(particle => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            transform: `rotate(${particle.x + particle.y}deg)`,
            background: `radial-gradient(circle, rgba(120,119,198,${particle.opacity}) 0%, transparent 70%)`
          }}
        />
      ))}

      {/* Floating Elements - CLIENT ONLY */}
      {isClient && floatingElements.map(element => (
        <div
          key={element.id}
          className={`${styles.floatingElement} ${styles[`floatingElement${element.type}`]}`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            transform: `rotate(${element.rotation}deg)`,
            animationDelay: `${element.id * 0.5}s`
          }}
        >
          {floatingShapes[element.type]}
        </div>
      ))}

      {/* Interactive Gradient - CLIENT ONLY */}
      {isClient && (
        <div className={styles.interactiveGradient} style={gradientStyle}></div>
      )}

      {/* Enhanced Glowing Orbs - CLIENT ONLY */}
      {isClient && (
        <>
          <div className={styles.glowOrb1} style={{
            left: `${mousePosition.x * 0.1}%`,
            top: `${mousePosition.y * 0.1}%`
          }}></div>
          <div className={styles.glowOrb2} style={{
            left: `${100 - mousePosition.x * 0.05}%`,
            top: `${100 - mousePosition.y * 0.05}%`
          }}></div>
          <div className={styles.glowOrb3} style={{
            left: `${mousePosition.x * 0.08}%`,
            top: `${100 - mousePosition.y * 0.08}%`
          }}></div>
        </>
      )}

      {/* Mouse Trail Effect - CLIENT ONLY */}
      {isClient && (
        <div className={styles.mouseTrail} style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`
        }}></div>
      )}

      <div className={styles.container}>
        {/* Enhanced Profile Section with Photo */}
        <div className={styles.profileSection}>
          {/* Profile Photo Container */}
          <div className={styles.profilePhotoContainer}>
            <div className={styles.photoWrapper}>
              <img
                src="/profile-photo.jpg"
                alt="Durgesh Upadhyay"
                className={`${styles.profilePhoto} ${imageLoaded ? styles.loaded : ''}`}
                onLoad={() => setImageLoaded(true)}
              />
              <div className={styles.photoGlow}></div>
              <div className={styles.photoFrame}></div>
              <div className={styles.photoParticles}></div>
            </div>
            
            {/* Status Badge */}
            <div className={styles.statusBadge}>
              <span className={styles.statusDot}></span>
              <span className={styles.statusText}>Available for work</span>
              <div className={styles.pingAnimation}></div>
            </div>
          </div>

          {/* Profile Badge for Mobile */}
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
        </div>

        {/* Main Content with Enhanced Stagger Animation */}
        <div className={styles.contentWrapper}>
          <h1 className={styles.title}>
            <span className={styles.titleGreeting}>Hi, I'm</span>
            <span className={styles.highlight}> Durgesh Upadhyay</span> 
            <span className={styles.wave}>👋</span>
          </h1>
          
          <h2 className={styles.subtitle}>
            I'm a{" "}
            <span className={styles.typewriter}>
              {displayText}
              <span className={`${styles.cursor} ${cursorBlink ? styles.blink : ''}`}>|</span>
            </span>
          </h2>

          <p className={styles.description}>
            Passionate <span className={styles.highlightText}>Frontend Developer</span> with{" "}
            <span className={styles.highlightText}>3 months</span> of hands-on experience 
            building <span className={styles.highlightText}>15+ projects</span> using modern 
            technologies. I specialize in creating interactive, responsive web applications 
            with <span className={styles.tech}>React</span>,{" "}
            <span className={styles.tech}>Next.js</span>, and{" "}
            <span className={styles.tech}>JavaScript</span>.
          </p>

          {/* Enhanced Interactive Stats Counter */}
          <div className={styles.stats}>
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={styles.statItem}
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className={styles.statIcon}>{stat.icon}</div>
                <span className={styles.statNumber} data-target={stat.target}>0</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statDescription}>{stat.description}</span>
                <div className={styles.statProgress}></div>
                <div className={styles.statGlow}></div>
              </div>
            ))}
          </div>

          {/* Enhanced Interactive Buttons */}
          <div className={styles.buttons}>
            <a href="/projects" className={styles.btnPrimary}>
              <span className={styles.btnContent}>
                <span className={styles.btnIcon}>📁</span>
                View My Work
                <span className={styles.btnSparkle}>✨</span>
              </span>
              <div className={styles.btnShine}></div>
              <div className={styles.btnParticles}></div>
            </a>
            <a href="/contact" className={styles.btnSecondary}>
              <span className={styles.btnContent}>
                <span className={styles.btnIcon}>💬</span>
                Contact Me
                <span className={styles.btnSparkle}>🌟</span>
              </span>
              <div className={styles.btnShine}></div>
              <div className={styles.btnParticles}></div>
            </a>
          </div>

          {/* Enhanced Interactive Tech Stack with Skill Levels */}
          <div className={styles.techStack}>
            <span className={styles.techLabel}>Tech Stack:</span>
            <div className={styles.techIcons}>
              {techStack.map((tech, index) => (
                <div
                  key={tech.name}
                  className={`${styles.techIconWrapper} ${activeTech === tech.name ? styles.active : ''}`}
                  style={{ animationDelay: `${0.6 + index * 0.05}s` }}
                  onMouseEnter={() => setActiveTech(tech.name)}
                  onMouseLeave={() => setActiveTech(null)}
                >
                  <span 
                    className={styles.techIcon}
                    title={`${tech.name} - ${tech.level}%`}
                    style={{ 
                      filter: `drop-shadow(0 5px 15px ${tech.color}40)`,
                      transform: activeTech === tech.name ? 'scale(1.2) translateY(-5px)' : 'scale(1)'
                    }}
                  >
                    {tech.icon}
                  </span>
                  <div className={styles.techTooltip}>
                    <span className={styles.techName}>{tech.name}</span>
                    <div className={styles.skillBar}>
                      <div 
                        className={styles.skillProgress} 
                        style={{ 
                          width: `${tech.level}%`,
                          background: tech.color
                        }}
                      ></div>
                    </div>
                    <span className={styles.skillLevel}>{tech.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Social Links */}
          <div className={styles.socialLinks}>
            {socialLinks.map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                style={{ 
                  animationDelay: `${0.8 + index * 0.1}s`,
                  '--social-color': social.color
                }}
                title={social.name}
                onMouseEnter={(e) => {
                  if (isClient) {
                    e.target.style.transform = 'translateY(-8px) scale(1.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (isClient) {
                    e.target.style.transform = 'translateY(0) scale(1)';
                  }
                }}
              >
                <span className={styles.socialIcon}>{social.icon}</span>
                <span className={styles.socialHoverText}>{social.name}</span>
                <span className={styles.socialPulse}></span>
              </a>
            ))}
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
          <span className={styles.scrollText}>Scroll to explore</span>
          <div className={styles.scrollArrow}>
            <span>↓</span>
            <span>↓</span>
            <span>↓</span>
          </div>
          <div className={styles.scrollLine}></div>
        </div>
      </div>

      {/* Background Grid */}
      <div className={styles.backgroundGrid}></div>

      {/* Fixed Code Background - NO RANDOM VALUES */}
      <div className={styles.codeBackground}>
        {codeLines.map((line, i) => (
          <div
            key={i}
            className={styles.codeLine}
            style={{
              left: `${line.left}%`,
              animationDelay: `${i * 0.5}s`,
              opacity: 0.2 + (i * 0.03)
            }}
          >
            {line.text}
          </div>
        ))}
      </div>
    </section>
  );
}