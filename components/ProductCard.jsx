import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">S/ {product.price}</p>
      <Link href={`/products/${product.id}`} className="btn-secondary">
        Ver detalle
      </Link>
    </div>
  );
}
