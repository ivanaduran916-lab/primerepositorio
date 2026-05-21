import React from "react";
import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Laptop Pro 15\"", description: "Potente laptop para trabajo y gaming", price: 999, category: "Electrónica", image: "src/assets/laptop.jpg" },
  { id: 2, name: "Auriculares Bluetooth", description: "Sonido premium con cancelación de ruido", price: 199, category: "Audio", image: "src/assets/auriculares.jpg" },
  { id: 3, name: "Smartphone X12", description: "Última generación con cámara profesional", price: 699, category: "Teléfonos", image: "src/assets/smartphone.jpg" },
  { id: 4, name: "Tablet Pro", description: "Pantalla 10\" ideal para entretenimiento", price: 449, category: "Electrónica", image: "src/assets/tablet.jpg" },
  { id: 5, name: "Mouse Gamer", description: "Mouse wireless con luces RGB", price: 49, category: "Accesorios", image: "src/assets/mouse.jpg" },
  { id: 6, name: "Smartwatch Pro", description: "Reloj inteligente con monitor de salud", price: 249, category: "Wearables", image: "src/assets/smartwhatch.jpg" },
  { id: 7, name: "Cámara Digital", description: "20MP con grabación 4K", price: 549, category: "Cámaras", image: "src/assets/camara.jpg" },
  { id: 8, name: "Micrófono USB", description: "Micrófono profesional para streaming", price: 129, category: "Audio", image: "src/assets/microfono.jpg" },
];

function Products() {
  const { addToCart } = useCart();

  return (
    <div className="products-page">
      <h1>Todos los Productos</h1>
      <p className="products-count">{products.length} productos disponibles</p>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <span className="category-badge">{product.category}</span>
            <h3>{product.name}</h3>
            <p className="description">{product.description}</p>
            <p className="price">${product.price}</p>
            <button 
              className="btn btn-primary"
              onClick={() => addToCart(product)}
            >
              Agregar al Carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

