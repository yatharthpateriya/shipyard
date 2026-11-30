import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Shipyard home">
          shipyard<span>.</span>
        </Link>
        <p className={styles.headerNote}>Objects for everyday living</p>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>The good things collection</p>
        <h1 className={styles.title}>A little more meaning in the everyday.</h1>
        <p className={styles.intro}>
          Thoughtfully chosen pieces for slower mornings, softer evenings, and
          all the lovely little moments in between.
        </p>

        <section aria-labelledby="collection-title">
          <div className={styles.sectionTop}>
            <h2 className={styles.sectionTitle} id="collection-title">
              Considered goods
            </h2>
            <p className={styles.count}>{products.length} pieces</p>
          </div>
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>shipyard. — made for keeping</span>
        <span>Thoughtful things, thoughtfully found.</span>
      </footer>
    </div>
  );
}
