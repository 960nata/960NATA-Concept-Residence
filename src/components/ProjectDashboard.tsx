"use client";

import React from "react";
import styles from "./ProjectDashboard.module.css";

export default function ProjectDashboard() {
  return (
    <div className={styles.dashboard}>
      {/* Main Content Area */}
      <main className={styles.container}>
        
        {/* Section 1: Overview & Specs */}
        <section id="overview" className={styles.dashboardSection}>
          <div className={`${styles.hero} animate-slide-up`}>
            <span className={styles.heroTag}>Architectural Visualization</span>
            <h2 className={styles.heroTitle}>960NATA Concept Residence</h2>
            <p className={styles.heroDesc}>
              A modern, double-story residential masterpiece utilizing cantilevered concrete volumes, floor-to-ceiling glazing, and premium natural materials to blend structures organically into forested surroundings.
            </p>
          </div>

          <div className={styles.specsGrid} style={{ marginTop: "2rem" }}>
            <div className={`${styles.specCard} glass-panel`}>
              <span className={styles.specLabel}>Total Built Area</span>
              <div className={styles.specValue}>450<span className={styles.specUnit}>sqm</span></div>
            </div>
            <div className={`${styles.specCard} glass-panel`}>
              <span className={styles.specLabel}>Project Location</span>
              <div className={styles.specValue}>Jakarta<span className={styles.specUnit}>ID</span></div>
            </div>
            <div className={`${styles.specCard} glass-panel`}>
              <span className={styles.specLabel}>Primary Material</span>
              <div className={styles.specValue}>Oak & Concrete</div>
            </div>
            <div className={`${styles.specCard} glass-panel`}>
              <span className={styles.specLabel}>Design Concept</span>
              <div className={styles.specValue}>Brutalist Modern</div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.copyright}>
          © 2026 960NATA Architecture. All rights reserved.
        </div>
        <div className={styles.footerLinks}>
          <a href="#" className={styles.footerLink}>Instagram</a>
          <a href="#" className={styles.footerLink}>Behance</a>
          <a href="#" className={styles.footerLink}>Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
