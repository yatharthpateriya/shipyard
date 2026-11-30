import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>A small detour</p>
      <h1 className={styles.title}>That piece isn’t here.</h1>
      <p className={styles.text}>
        It may have moved on, or perhaps the link has a typo. Let’s find
        something lovely back in the collection.
      </p>
      <Link className={styles.link} href="/">
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
    </main>
  );
}
