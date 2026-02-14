import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import styles from "../../CSS/Home.module.css";
import Footer from "../components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Simulate loading (e.g., fetching initial data)
  // useEffect(() => {
  //   const timer = setTimeout(() => setLoading(false), 1500); // 1.5 sec loading simulation
  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) return <Loader />;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.heading}>Welcome to MADE — Your MCQ Test Platform</h1>
        <p className={styles.subtext}>
          Prepare for competitive exams with tailored MCQ tests, track your progress,
          and sharpen your skills with expert-curated questions across multiple subjects.
        </p>
        <div className={styles.buttonGroup}>
          <Link to="/login" className={styles.buttonPrimary}>
            Login
          </Link>
          <Link to="/signup" className={styles.buttonSecondary}>
            Sign Up
          </Link>
        </div>
      </header>

      <section className={styles.aboutSection}>
        <h2>About MADE</h2>
        <p>
          MADE is designed to empower learners and aspirants by providing an interactive,
          user-friendly platform for multiple-choice questions in various subjects.
          We focus on quality content, progress tracking, and a seamless testing experience.
        </p>
      </section>

      <section className={styles.featuresSection}>
        <h2>Why Choose MADE?</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureItem}>
            <span className={styles.featureIcon}>🧠</span>
            <h3>Expert Questions</h3>
            <p>All questions are carefully crafted by experts for accuracy and relevance.</p>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureIcon}>⏳</span>
            <h3>Timed Tests</h3>
            <p>Practice under real exam conditions with customizable timers.</p>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureIcon}>📊</span>
            <h3>Progress Tracking</h3>
            <p>View your test history and improvement over time.</p>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
