import { Link } from 'react-router-dom';
import styles from '../../CSS/Verify.module.css'; // 🔧 Create this CSS file

export default function VerifySuccess() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.heading}>✅ Email Verified</h2>
        <p className={styles.message}>
          Your email has been successfully verified. You can now log in and start using <strong>MADE</strong>.
        </p>
        <Link to="/login" className={styles.button}>
          Go to Login
        </Link>
      </div>
    </div>
  );
}
