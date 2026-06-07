"use client";

import React, { useRef, useEffect } from "react";
import styles from "./ScrollExperience.module.css";
import ProjectDashboard from "./ProjectDashboard";

export default function ScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const contentContainerRef = useRef<HTMLDivElement>(null);

  const targetTimeRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    const heroContent = heroContentRef.current;
    const scrollPrompt = scrollPromptRef.current;
    const contentContainer = contentContainerRef.current;
    
    if (!container || !video) return;

    // Reset video on load
    video.currentTime = 0;
    video.pause();

    const handleScroll = () => {
      const scrollY = container.scrollTop;
      const viewportHeight = window.innerHeight;
      
      const ratio = Math.min(Math.max(scrollY / viewportHeight, 0), 1);

      // 1. Direct DOM styling for Hero Content (fade out and slide up)
      if (heroContent) {
        const opacity = Math.max(1 - ratio * 2.5, 0);
        const transformY = ratio * -100;
        heroContent.style.opacity = opacity.toString();
        heroContent.style.transform = `translateY(${transformY}px)`;
      }

      // 2. Direct DOM styling for Scroll Prompt (fade out)
      if (scrollPrompt) {
        if (ratio > 0.1) {
          scrollPrompt.style.opacity = "0";
          scrollPrompt.style.pointerEvents = "none";
        } else {
          scrollPrompt.style.opacity = (0.8 * (1 - ratio / 0.1)).toString();
          scrollPrompt.style.pointerEvents = "auto";
        }
      }

      // 3. Set target seek time bound directly to scroll ratio
      if (video.duration) {
        targetTimeRef.current = video.duration * ratio;
      }
    };

    // Smooth seeking loop (runs outside React rendering at 60fps)
    const updateVideoState = () => {
      if (video && video.duration) {
        const current = video.currentTime;
        const target = targetTimeRef.current;
        const ease = 0.15; // interpolation coefficient for smooth seeking
        const lerpedTarget = current + (target - current) * ease;
        const diff = lerpedTarget - current;
        
        if (Math.abs(diff) > 0.01 && !video.seeking) {
          video.currentTime = lerpedTarget;
        }

        // Synchronize Dashboard Reveal opacity and slide-up transition smoothly with ratio
        const scrollY = container.scrollTop;
        const viewportHeight = window.innerHeight;
        const ratio = Math.min(Math.max(scrollY / viewportHeight, 0), 1);

        if (contentContainer) {
          contentContainer.style.opacity = ratio.toString();
          contentContainer.style.transform = `translateY(${(1 - ratio) * 40}px)`;
          contentContainer.style.pointerEvents = ratio > 0.5 ? "auto" : "none";
        }
      }
      animationFrameRef.current = requestAnimationFrame(updateVideoState);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    animationFrameRef.current = requestAnimationFrame(updateVideoState);

    // Initial positioning check
    handleScroll();

    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const scrollToContent = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
      });
    }
  };

  return (
    <div ref={containerRef} className={`${styles.scrollWrapper} ${styles.snapEnabled}`}>
      {/* Fixed Fullscreen Video */}
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          src="/intro-walkthrough.mp4"
          muted
          playsInline
          preload="auto"
          className={styles.videoBg}
          style={{ willChange: "transform", transform: "translateZ(0)" }} // Force hardware acceleration
        />
      </div>

      {/* Vignette Overlay for text legibility (remains clear and visible) */}
      <div className={styles.overlay} />

      {/* Section 1: Fullscreen Hero */}
      <section className={styles.heroSection}>
        <div ref={heroContentRef} className={styles.heroContent}>
          <span className={styles.brand}>960NATA Architect</span>
          <h1 className={styles.title}>CONCEPT RESIDENCE</h1>
          <div className={styles.divider} />
          <p className={styles.desc}>
            An immersive spatial journey. Scroll once to enter the residence and experience the interactive floorplan and interior visualizations.
          </p>
        </div>

        <div ref={scrollPromptRef} className={styles.scrollPrompt} onClick={scrollToContent}>
          <span className={styles.scrollText}>Scroll to Enter</span>
          <div className={styles.scrollMouse}>
            <div className={styles.scrollWheel} />
          </div>
        </div>
      </section>

      {/* Section 2: Main Dashboard Section (Slides up - Section 2) */}
      <div ref={contentContainerRef} className={styles.contentContainer}>
        <ProjectDashboard />
      </div>
    </div>
  );
}
