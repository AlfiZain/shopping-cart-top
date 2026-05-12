import styles from './SectionHeader.module.css';

export default function SectionHeader({ badge, title }) {
  return (
    <div className={styles.header}>
      <span>{badge}</span>
      <h2>{title}</h2>
    </div>
  );
}
