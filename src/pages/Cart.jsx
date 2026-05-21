import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart, getTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
<h1>🛒 Tu Carrito de Ivishop está Vacío</h1>
        <p>Agrega algunos productos para comenzar</p>
        <Link to="/products" className="btn btn-primary">Ver Productos</Link>
      </div>
    );
  }

  const shipping = getTotal() > 50 ? 0 : 10;
  const total = getTotal() + shipping;

  return (
    <div className="cart-page">
      <h1>Tu Carrito de Compras</h1>
      
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="price">${item.price} c/u</p>
            </div>
            <div className="quantity-controls">
              <span>Cantidad: {item.quantity}</span>
              <button 
                className="btn-remove"
                onClick={() => removeFromCart(item.id)}
              >
                -
              </button>
            </div>
            <p className="item-total">${item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Resumen del Pedido</h3>
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${getTotal()}</span>
        </div>
        <div className="summary-row">
          <span>Envío:</span>
          <span>{shipping === 0 ? "Gratis" : `$${shipping}`}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${total}</span>
        </div>
        
        <Link 
          to="/checkout" 
          className="btn btn-primary btn-checkout"
        >
          Proceder al Pago
        </Link>
        
        <button 
          className="btn btn-danger"
          onClick={clearCart}
        >
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
}

export default Cart;

