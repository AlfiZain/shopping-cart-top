import { Link } from 'react-router-dom';
import styles from './InfoCard.module.css';
import { SquareArrowUpRight } from 'lucide-react';

export default function InfoCardLink({ title, description, href }) {
  return (
    <Link to={href} className={styles.cardLink}>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className={styles.iconWrapper}>
        <SquareArrowUpRight className={styles.icon} />
      </div>
    </Link>
  );
}
