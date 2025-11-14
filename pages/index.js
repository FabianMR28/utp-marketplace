import Link from 'next/link';

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h1>Bienvenido a UTP Marketplace</h1>
        <p>Compra y vende productos fácilmente.</p>
        <Link href="/products" className="btn-primary">
          Ver productos
        </Link>
      </div>
    </section>
  );
}
