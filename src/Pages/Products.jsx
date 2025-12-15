import { useNavigate } from "react-router-dom";
import { products } from "../Data/Products";

function Products() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Productos</h2>

      {products.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - ${product.price}
          </p>
          <button onClick={() => navigate(`/products/${product.id}`)}>
            Ver detalle
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;