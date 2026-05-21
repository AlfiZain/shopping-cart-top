import styles from './ErrorState.module.css';

export default function ErrorState({
  message = 'An error occurred, please try again later',
  onRetry,
}) {
  return (
    <div className={styles.errorState}>
      <p className={styles.message}>{message}</p>

      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
