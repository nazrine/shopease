import { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useContext(CartContext);


  const totalPrice = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );


  if (cart.length === 0) {

    return (
      <div className="container text-center py-5">

        <h2 className="fw-bold">
          Your Cart is Empty
        </h2>

        <p className="text-muted">
          Add some products to your cart.
        </p>

        <Link
          to="/products"
          className="btn btn-primary"
        >
          Continue Shopping
        </Link>

      </div>
    );

  }


  return (
    <div className="container py-5">

      <h1 className="fw-bold mb-4">
        Shopping Cart
      </h1>


      <div className="row">


        {/* Cart Products */}

        <div className="col-md-8">

          {cart.map((product) => (

            <div
              className="card border-0 shadow-sm mb-3"
              key={product.id}
            >

              <div className="card-body">

                <div className="row align-items-center">


                  {/* Image */}

                  <div className="col-md-2">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="img-fluid rounded"
                    />

                  </div>


                  {/* Product */}

                  <div className="col-md-3">

                    <h5 className="fw-bold">
                      {product.name}
                    </h5>

                    <small className="text-muted">
                      ₹{product.price}
                    </small>

                  </div>


                  {/* Quantity */}

                  <div className="col-md-4">

                    <div className="d-flex align-items-center gap-2">

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          decreaseQuantity(product.id)
                        }
                      >
                        -
                      </button>

                      <span className="fw-bold px-2">
                        {product.quantity}
                      </span>

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          increaseQuantity(product.id)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>


                  {/* Remove */}

                  <div className="col-md-3">

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() =>
                        removeFromCart(product.id)
                      }
                    >
                      Remove
                    </button>

                  </div>


                </div>

              </div>

            </div>

          ))}

        </div>


        {/* Summary */}

        <div className="col-md-4">

          <div className="card border-0 shadow-sm p-4">

            <h4 className="fw-bold mb-4">
              Order Summary
            </h4>


            <div className="d-flex justify-content-between mb-3">

              <span>
                Total Items
              </span>

              <span>
                {cart.reduce(
                  (total, product) =>
                    total + product.quantity,
                  0
                )}
              </span>

            </div>


            <div className="d-flex justify-content-between mb-4">

              <span>
                Total Price
              </span>

              <strong>
                ₹{totalPrice}
              </strong>

            </div>


            <Link
              to="/checkout"
              className="btn btn-primary w-100"
            >
              Proceed to Checkout
            </Link>

          </div>

        </div>


      </div>

    </div>
  );
}

export default Cart;