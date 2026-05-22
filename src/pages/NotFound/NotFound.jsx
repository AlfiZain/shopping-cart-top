import styles from './NotFound.module.css';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className={styles.notFound}>
      <div className={styles.card}>
        <span className={styles.badge}>404 Error</span>

        <h1 className={styles.title}>Page Not Found</h1>

        <p className={styles.description}>
          The page you are looking for doesn&apos;t exist or may have been
          moved.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryButton}>
            Back to Home
          </Link>

          <button
            className={styles.secondaryButton}
            onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
}
