import styles from "./tryon-loader.module.css";

export function TryOnLoader() {
  return (
    <div role="status" className="w-full min-w-0">
      <p className={styles.loaderLabel}>Creating your try-on</p>
      <div className={styles.loader} aria-hidden="true">
        <span className={styles.ball}><span className={styles.dots} /></span>
      </div>
    </div>
  );
}
