import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import styles from "./page.module.css";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">
        <span aria-hidden="true">←</span> Back to all goods
      </Link>
      <article className={styles.product}>
        <div className={styles.art} style={{ backgroundColor: product.color }}>
          <span className={styles.symbol} aria-hidden="true">
            {product.symbol}
          </span>
          <span className={styles.artLabel}>shipyard / selected objects</span>
        </div>
        <div className={styles.details}>
          <p className={styles.category}>{product.category}</p>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <div className={styles.rule} />
          <p className={styles.description}>{product.description}</p>
          <p className={styles.note}>
            Chosen with care. Made to be used, loved, and kept for a long time.
          </p>
          <Link className={styles.continue} href="/">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
