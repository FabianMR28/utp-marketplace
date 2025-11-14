import ProductCard from '@/components/ProductCard';

export default function Products({ products }) {
  // Prevención: si products no es array
  if (!Array.isArray(products)) {
    return (
      <section className="products">
        <h2>Error al cargar los productos 😓</h2>
        <p>Verifica la conexión con la base de datos o revisa la API.</p>
      </section>
    );
  }

  return (
    <section className="products">
      <h2>Productos disponibles</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch('http://localhost:3000/api/products');
    const data = await res.json();

    // Si data no es un array, devolvemos vacío
    return { props: { products: Array.isArray(data) ? data : [] } };
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return { props: { products: [] } };
  }
}
