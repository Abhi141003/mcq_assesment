import { useNavigate } from 'react-router-dom';
import styles from '../../CSS/Navbar.module.css';

export default function Navbar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('token');
    navigate('/');
  }

  function handleLogoClick() {
    navigate(token ? '/dashboard' : '/');
  }

  function handlePremiumClick() {
    if (token) {
      navigate('/premium');
    } else {
      alert("🔒 Please login to access premium content.");
      navigate('/login');
    }
  }

  return (
    <nav className={styles.navbar}>
      <span className={styles.brand} onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        MADE
      </span>

      <div className={styles.links}>
        <button className={styles.premiumButton} onClick={handlePremiumClick}>
          Premium
        </button>

        {token ? (
          <button onClick={logout} className={styles.button}>Logout</button>
        ) : (
          <>
            <span className={styles.link} onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>
              Login
            </span>
            <span className={styles.link} onClick={() => navigate('/signup')} style={{ cursor: 'pointer' }}>
              Sign Up
            </span>
          </>
        )}
      </div>
    </nav>
  );
}
