import { Link } from 'react-router-dom';
import styles from './EmptyState.module.css';

export default function EmptyState({
  icon,
  title,
  description,
  action,
  onClick,
  href,
  linkText,
}) {
  return (
    <div className={styles.emptyState}>
      {icon && <div className={styles.icon}>{icon}</div>}

      {title && <h2 className={styles.title}>{title}</h2>}

      {description && <p className={styles.description}>{description}</p>}

      {action ? (
        <div className={styles.action}>
          <button onClick={onClick}>{action}</button>
        </div>
      ) : href && linkText ? (
        <div className={styles.action}>
          <Link to={href}>{linkText}</Link>
        </div>
      ) : (
        ''
      )}
    </div>
  );
}
