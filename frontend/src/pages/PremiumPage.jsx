// src/pages/PremiumPage.jsx
import styles from '../../CSS/PremiumPage.module.css';
import { useNavigate } from 'react-router-dom';

export default function PremiumPage() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handlePurchase = (tier) => {
    if (!token) return navigate('/login');
    // For now just simulate success
    alert(`✅ Payment successful for ${tier} Package.\nYour premium questions will be sent via email shortly.`);
    // Here you can trigger the backend API to send email
    // POST /api/premium/send with token and tier
  };

  return (
    <div className={styles.premiumPage}>
      <h1>💎 Upgrade to Premium</h1>
      <p className={styles.subtitle}>Get access to exclusive handpicked questions and practice material</p>

      <div className={styles.packageGrid}>
        {["Basic", "Moderate", "Advance"].map((tier, index) => (
          <div key={tier} className={styles.card}>
            <h2 className={styles.tier}>{tier} Plan</h2>
            <p className={styles.price}>
              ₹{tier === "Basic" ? 99 : tier === "Moderate" ? 199 : 399}
            </p>
            <ul className={styles.features}>
              <li>✔️ {tier === "Basic" ? 50 : tier === "Moderate" ? 100 : 200} curated MCQs</li>
              <li>📧 Delivered directly to your email</li>
              <li>🧠 Topic-wise categorization</li>
              <li>🔒 Lifetime access</li>
              {tier === "Advance" && <li>💡 Includes explanations</li>}
              {tier !== "Basic" && <li>🏆 Mock Tests Included</li>}
            </ul>
            <button className={styles.buyBtn} onClick={() => handlePurchase(tier)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
