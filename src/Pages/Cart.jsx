import { useNavigate } from "react-router-dom";

function Cart({ cart, clearCart }) {
  const navigate = useNavigate();

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2>Carrito</h2>

      {cart.length === 0 && <p>Carrito vacío</p>}

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ${item.price}
        </p>
      ))}

      <h3>Total: ${total}</h3>

      <button onClick={clearCart}>Vaciar carrito</button>
      <button onClick={() => navigate("/products")}>
        Seguir comprando
      </button>
    </div>
  );
}

export default Cart;
