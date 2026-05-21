import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";

function Checkout() {
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [orderComplete, setOrderComplete] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderComplete(true);
    clearCart();
  };

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="checkout-page">
<h1>Tu carrito de Ivishop está vacío</h1>
        <Link to="/products" className="btn btn-primary">Ver Productos</Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="checkout-page order-success">
        <div className="success-message">
          <h1>✅ ¡Pedido Confirmado!</h1>
          <p>Gracias por tu compra, {formData.name}!</p>
          <p>Te hemos enviado un correo a {formData.email}</p>
          <Link to="/" className="btn btn-primary">Volver al Inicio</Link>
        </div>
      </div>
    );
  }

  const shipping = getTotal() > 50 ? 0 : 10;
  const total = getTotal() + shipping;

  return (
    <div className="checkout-page">
      <h1>Finalizar Compra</h1>
      
      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Información de Envío</h2>
          <div className="form-group">
            <label>Nombre Completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Dirección</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Ciudad</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <h2>Información de Pago</h2>
          <div className="form-group">
            <label>Número de Tarjeta</label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Expiración</label>
              <input
                type="text"
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                required
              />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Completar Pedido - ${total}
          </button>
        </form>

        <div className="order-summary">
          <h3>Resumen del Pedido</h3>
          {cart.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.name} x{item.quantity}</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <hr />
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
        </div>
      </div>
    </div>
  );
}

export default Checkout;

