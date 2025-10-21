// components/Navbar.js
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
// components/Navbar.js
import styles from './Navbar.module.css'; // Same folder

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set active link based on current path
  useEffect(() => {
    setActiveLink(pathname);
  }, [pathname]);

  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/about', label: 'About', icon: '👨‍💻' },
    { href: '/projects', label: 'Projects', icon: '🚀' },
    { href: '/contact', label: 'Contact', icon: '📧' },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
        <div className={styles.navContainer}>
          {/* Logo */}
          <Link 
            href="/" 
            className={styles.logo}
            onClick={closeMenu}
          >
            <span className={styles.logoIcon}>💻</span>
            <span className={styles.logoText}>
              Durgesh<span className={styles.logoHighlight}>Portfolio</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className={styles.navLinks}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  activeLink === item.href ? styles.navLinkActive : ''
                }`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
                <span className={styles.linkUnderline}></span>
              </Link>
            ))}
            
            {/* Social Links */}
            <div className={styles.socialLinks}>
              <a 
                href="https://github.com/DurgeshUpadhyay7" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="GitHub"
              >
                <span>🐙</span>
              </a>
              <a 
                href="https://linkedin.com/in/durgeshupadhyay7" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="LinkedIn"
              >
                <span>💼</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div className={`${styles.menuIcon} ${isOpen ? styles.menuIconOpen : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
          <div className={styles.mobileMenuContent}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileNavLink} ${
                  activeLink === item.href ? styles.mobileNavLinkActive : ''
                }`}
                onClick={closeMenu}
              >
                <span className={styles.mobileNavIcon}>{item.icon}</span>
                {item.label}
              </Link>
            ))}
            
            {/* Mobile Social Links */}
            <div className={styles.mobileSocialLinks}>
              <a 
                href="https://github.com/DurgeshUpadhyay7" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.mobileSocialLink}
              >
                <span>🐙 GitHub</span>
              </a>
              <a 
                href="https://linkedin.com/in/durgeshupadhyay7" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.mobileSocialLink}
              >
                <span>💼 LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Background Overlay */}
        {isOpen && (
          <div 
            className={styles.overlay}
            onClick={closeMenu}
          ></div>
        )}
      </nav>

      {/* Navigation Blur Effect */}
      <div className={styles.navSpacer}></div>
    </>
  );
}