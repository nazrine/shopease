import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import products from "../data/products.json";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container py-5">
        <h2>Product not found</h2>
      </div>
    );
  }

  const handleAddToCart = () => {

    if (!user) {
      alert("Please login to add products to cart");
      navigate("/login");
      return;
    }

    addToCart(product);

    alert("Product added to cart!");
  };

  return (
    <div className="container py-5">

      <div className="row align-items-center">

        <div className="col-md-6">

          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded-4 shadow"
          />

        </div>

        <div className="col-md-6">

          <small className="text-primary">
            {product.category}
          </small>

          <h1 className="fw-bold mt-2">
            {product.name}
          </h1>

          <p className="text-muted mt-3">
            {product.description}
          </p>

          <h2 className="fw-bold">
            ₹{product.price}
          </h2>

          <button
            onClick={handleAddToCart}
            className="btn btn-primary mt-3 px-4"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;