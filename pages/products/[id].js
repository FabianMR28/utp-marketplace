export default function ProductDetail({ product }) {
  if (!product) return <p>Producto no encontrado.</p>;

  return (
    <section className="product-detail">
      <img src={product.image} alt={product.name} />
      <div className="info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">S/ {product.price}</p>
        <button className="btn-primary">Agregar al carrito</button>
      </div>
    </section>
  );
}

export async function getServerSideProps({ params }) {
  const res = await fetch(`http://localhost:3000/api/products/${params.id}`);
  const product = await res.json();
  return { props: { product } };
}
