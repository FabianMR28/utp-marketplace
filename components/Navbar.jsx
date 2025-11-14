import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="navbar">
      <div className="logo">UTP Market</div>
      <ul className="nav-links">
        <li className={router.pathname === '/' ? 'active' : ''}>
          <Link href="/">Inicio</Link>
        </li>
        <li className={router.pathname.startsWith('/products') ? 'active' : ''}>
          <Link href="/products">Productos</Link>
        </li>
        <li className={router.pathname === '/cart' ? 'active' : ''}>
          <Link href="/cart">Carrito</Link>
        </li>
      </ul>
    </nav>
  );
}
