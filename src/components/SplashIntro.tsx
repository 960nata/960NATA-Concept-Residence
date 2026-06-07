"use client";

import React, { useRef, useState, useEffect } from "react";
import styles from "./SplashIntro.module.css";

interface SplashIntroProps {
  onEnterComplete: () => void;
}

export default function SplashIntro({ onEnterComplete }: SplashIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Auto-play the video muted on load
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log("Autoplay was blocked by browser:", err);
          setIsPlaying(false);
        });
    }
  }, []);

  // Update progress bar
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration || 1;
      setProgress((current / duration) * 100);

      // Auto-transition when video finishes
      if (videoRef.current.ended) {
        handleComplete();
      }
    }
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleEnter = () => {
    setIsTransitioning(true);
    
    if (videoRef.current) {
      // Unmute and play from current position
      videoRef.current.muted = false;
      setIsMuted(false);
      videoRef.current.play();
      setIsPlaying(true);
    }

    // After 5 seconds of cinematic interior flight, transition to dashboard
    setTimeout(() => {
      handleComplete();
    }, 5500);
  };

  const handleComplete = () => {
    setIsDone(true);
    // Let the fadeOut CSS transition run before notifying parent
    setTimeout(() => {
      onEnterComplete();
    }, 1200);
  };

  return (
    <div className={`${styles.introContainer} ${isDone ? styles.fadeOut : ""}`}>
      <video
        ref={videoRef}
        className={`${styles.videoBg} ${isTransitioning ? styles.zoomIn : ""}`}
        src="/intro-walkthrough.mp4"
        loop={!isTransitioning} // Loop while browsing introduction, play to completion once "Entered"
        muted={isMuted}
        playsInline
        onTimeUpdate={handleTimeUpdate}
      />

      {/* Progress line */}
      <div className={styles.progressBarContainer}>
        <div 
          className={styles.progressBar} 
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Upper controls */}
      <div className={styles.controlsTop}>
        <button 
          onClick={handlePlayPause} 
          className={styles.controlBtn}
          title={isPlaying ? "Pause" : "Play"}
          aria-label={isPlaying ? "Pause Video" : "Play Video"}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="6" y="4" width="4" height="16" fill="currentColor" />
              <rect x="14" y="4" width="4" height="16" fill="currentColor" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 3l14 9-14 9V3z" fill="currentColor" />
            </svg>
          )}
        </button>

        <button 
          onClick={handleMuteToggle} 
          className={styles.controlBtn}
          title={isMuted ? "Unmute" : "Mute"}
          aria-label={isMuted ? "Unmute Sound" : "Mute Sound"}
        >
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
              <line x1="23" y1="9" x2="17" y2="15" strokeWidth="2.5" />
              <line x1="17" y1="9" x2="23" y2="15" strokeWidth="2.5" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          )}
        </button>
      </div>

      {/* Main Brand Overlay */}
      <div className={`${styles.overlay} ${isTransitioning ? styles.transitioningOverlay : ""}`}>
        <div className={styles.brand}>
          <span className={styles.subtitle}>960NATA Architect</span>
          <h1 className={styles.title}>CONCEPT RESIDENCE</h1>
          <div className={styles.divider} />
          <p className={styles.description}>
            A cinematic voyage from landscape to concrete geometry. Experience structural fluidity and luxury design crafted in three dimensions.
          </p>
        </div>

        <div className={styles.ctaWrapper}>
          <button onClick={handleEnter} className={styles.enterBtn}>
            Enter Experience
          </button>
        </div>
      </div>

      {/* Skip Button during flight */}
      {isTransitioning && (
        <div className={styles.skipWrapper}>
          <button onClick={handleComplete} className={styles.skipBtn}>
            Skip Intro
          </button>
        </div>
      )}
    </div>
  );
}
