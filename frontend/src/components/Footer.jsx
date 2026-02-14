import styles from "../../CSS/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()}{" "}
        <span className={styles.brand}>MADE</span> —{" "}
        <span className={styles.tagline}>Majesty in Motion</span>
      </p>
    </footer>
  );
}
