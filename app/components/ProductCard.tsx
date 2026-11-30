import Link from "next/link";
import type { Product } from "../data/products";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className={styles.card} href={`/products/${product.id}`}>
      <div className={styles.art} style={{ backgroundColor: product.color }}>
        <span className={styles.badge}>{product.badge}</span>
        <span className={styles.symbol} aria-hidden="true">
          {product.symbol}
        </span>
      </div>
      <div className={styles.info}>
        <div>
          <p className={styles.category}>{product.category}</p>
          <h2 className={styles.name}>{product.name}</h2>
        </div>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
      </div>
      <span className={styles.view}>View details <span aria-hidden="true">↗</span></span>
    </Link>
  );
}
