"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/Contact.module.css";

export default function ContactPage() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "Udurgesh910@gmail.com",
      link: "mailto:Udurgesh910@gmail.com"
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+91 7275985908",
      link: "tel:+917275985908"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "linkedin.com/in/durgesh-coder",
      link: "https://www.linkedin.com/in/durgesh-coder/"
    },
    {
      icon: "🐦",
      title: "Twitter",
      value: "@7pandit_durgesh",
      link: "https://x.com/7pandit_durgesh?t=2uirS7b87XjpowvpwgnDMA&s=09"
    },
    {
      icon: "📍",
      title: "Location",
      value: "Jaunpur, UP 222175",
      link: null
    },
    {
      icon: "🐙",
      title: "GitHub",
      value: "github.com/DurgeshUpadhyay7",
      link: "https://github.com/DurgeshUpadhyay7"
    }
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus("success");
      setForm({ name: "", email: "", message: "" });
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      setSubmitStatus("error");
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Add floating animation for background elements
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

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

  return (
    <section className={styles.contactSection}>
      {/* Animated Background Elements */}
      <div 
        className={styles.floatingShape1}
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
        }}
      ></div>
      <div 
        className={styles.floatingShape2}
        style={{
          transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`
        }}
      ></div>
      <div 
        className={styles.floatingShape3}
        style={{
          transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px)`
        }}
      ></div>

      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.header}>
          <h1 className={styles.heading}>
            Let's <span className={styles.highlight}>Connect</span>
          </h1>
          <p className={styles.subtitle}>
            Have a project in mind or want to discuss opportunities? 
            I'd love to hear from you! Let's create something amazing together.
          </p>
        </div>

        <div className={styles.content}>
          {/* Contact Information */}
          <div className={styles.contactInfo}>
            <h2 className={styles.infoTitle}>Get in Touch</h2>
            <p className={styles.infoSubtitle}>
              Feel free to reach out through any of these platforms. 
              I'm always open to discussing new projects and opportunities.
            </p>
            
            <div className={styles.contactCards}>
              {contactInfo.map((item, index) => (
                <div 
                  key={index} 
                  className={styles.contactCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.cardIcon}>{item.icon}</div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    {item.link ? (
                      <a 
                        href={item.link} 
                        target={item.link.startsWith('http') ? "_blank" : "_self"}
                        rel={item.link.startsWith('http') ? "noopener noreferrer" : ""}
                        className={styles.cardLink}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className={styles.cardValue}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className={styles.quickActions}>
              <h3 className={styles.actionsTitle}>Quick Connect</h3>
              <div className={styles.actionButtons}>
                <a 
                  href="tel:+917275985908" 
                  className={styles.actionBtn}
                >
                  <span className={styles.actionIcon}>📞</span>
                  Call Now
                </a>
                <a 
                  href="https://wa.me/917275985908" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.actionBtn}
                >
                  <span className={styles.actionIcon}>💬</span>
                  WhatsApp
                </a>
                <a 
                  href="mailto:Udurgesh910@gmail.com" 
                  className={styles.actionBtn}
                >
                  <span className={styles.actionIcon}>📧</span>
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formContainer}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Send Message</h2>
              <p className={styles.formSubtitle}>
                Fill out the form below and I'll get back to you within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={`${styles.formGroup} ${focusedField === 'name' ? styles.focused : ''}`}>
                <label htmlFor="name" className={styles.label}>
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={handleBlur}
                  required
                  placeholder="Enter your full name"
                  className={styles.input}
                />
                <div className={styles.focusBorder}></div>
              </div>

              <div className={`${styles.formGroup} ${focusedField === 'email' ? styles.focused : ''}`}>
                <label htmlFor="email" className={styles.label}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  required
                  placeholder="you@example.com"
                  className={styles.input}
                />
                <div className={styles.focusBorder}></div>
              </div>

              <div className={`${styles.formGroup} ${focusedField === 'message' ? styles.focused : ''}`}>
                <label htmlFor="message" className={styles.label}>
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={handleBlur}
                  required
                  placeholder="Tell me about your project or just say hello..."
                  className={styles.textarea}
                ></textarea>
                <div className={styles.focusBorder}></div>
              </div>

              <button 
                type="submit" 
                className={`${styles.submitBtn} ${isSubmitting ? styles.submitting : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className={styles.spinner}></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <span className={styles.sendIcon}>🚀</span>
                    Send Message
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className={styles.successMessage}>
                  <span className={styles.successIcon}>✅</span>
                  Thank you! Your message has been sent successfully. I'll get back to you soon!
                </div>
              )}

              {submitStatus === "error" && (
                <div className={styles.errorMessage}>
                  <span className={styles.errorIcon}>❌</span>
                  Oops! Something went wrong. Please try again or contact me directly via email.
                </div>
              )}
            </form>
          </div>
        </div>

        {/* CTA Section */}
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Ready to Start Your Project?</h2>
          <p className={styles.ctaText}>
            Let's turn your ideas into reality. I'm available for freelance work and collaborations.
          </p>
          <div className={styles.ctaButtons}>
            <a 
              href="mailto:Udurgesh910@gmail.com" 
              className={styles.ctaPrimary}
            >
              📧 Email Me Directly
            </a>
            <a 
              href="tel:+917275985908" 
              className={styles.ctaSecondary}
            >
              📞 Call Now
            </a>
            <a 
              href="/projects" 
              className={styles.ctaTertiary}
            >
              🚀 View My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}