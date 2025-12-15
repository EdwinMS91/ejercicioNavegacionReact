import { useParams, useNavigate } from "react-router-dom";
import { products } from "../Data/Products";

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Producto no encontrado</h2>;

  const handleAdd = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div>
      <h2>Detalle del producto</h2>
      <p>ID: {product.id}</p>
      <p>{product.name}</p>
      <p>${product.price}</p>
      <button onClick={handleAdd}>Agregar al carrito</button>
    </div>
  );
}

export default ProductDetail;
