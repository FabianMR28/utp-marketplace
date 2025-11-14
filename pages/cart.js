import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Cargar carrito desde localStorage
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar />
      <main className="container mt-5">
        <h2>🛒 Carrito de Compras</h2>

        {cartItems.length === 0 ? (
          <p>No tienes productos en tu carrito.</p>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="card mb-3 p-3 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5>{item.name}</h5>
                    <p>S/ {item.price.toFixed(2)}</p>
                  </div>
                  <button
                    className="btn btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Quitar
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-4">
              <h4>Total: S/ {total.toFixed(2)}</h4>
              <button className="btn btn-success mt-2">Finalizar compra</button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
