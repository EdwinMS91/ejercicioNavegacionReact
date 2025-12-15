import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "10px", padding: "10px" }}>
      <Link to="/">Home</Link>
      <Link to="/products">Productos</Link>
      <Link to="/cart">Carrito</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
}

export default Navbar;
