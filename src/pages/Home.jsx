import React from "react";
import { Link } from "react-router-dom";

function Home() {
const featuredProducts = [
    { id: 1, name: "Laptop Pro", price: 999, image: "/src/assets/laptop.jpg" },
    { id: 2, name: "Auriculares", price: 199, image: "/src/assets/auriculares.jpg" },
    { id: 3, name: "Smartphone", price: 699, image: "/src/assets/smartphone.jpg" },
    { id: 4, name: "Tablet", price: 449, image: "/src/assets/tablet.jpg" },
  ];

  return (
    <div className="home-page">
      <section className="hero">
<h1>Bienvenido a Ivishop</h1>
        <p>Los mejores productos tecnológicos al mejor precio</p>
        <Link to="/products" className="btn btn-primary">Ver Productos</Link>
      </section>

      <section className="featured">
        <h2>Productos Destacados</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <Link to="/products" className="btn">Ver más</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <h3>🚚 Envío Gratis</h3>
          <p>En pedidos mayores a $50</p>
        </div>
        <div className="feature">
          <h3>🔒 Compra Segura</h3>
          <p>Tu información está protegida</p>
        </div>
        <div className="feature">
          <h3>↩️ Devoluciones</h3>
          <p>Hasta 30 días después de tu compra</p>
        </div>
      </section>
    </div>
  );
}

export default Home;

