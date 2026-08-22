import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Checkout() {

  const {
  cart,
  clearCart
} = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  const [name, setName] = useState(
    user?.name || ""
  );

  const [email, setEmail] = useState(
    user?.email || ""
  );

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");


  // Calculate total

  const totalPrice = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );


  // Place Order

 const placeOrder = (e) => {

  e.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }


  const order = {

    id: Date.now(),

    customer: name,

    email: email,

    phone: phone,

    address: address,

    payment: payment,

    products: cart,

    total: totalPrice,

    date: new Date().toLocaleDateString(),

    status: "Pending"

  };


  const existingOrders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];


  const updatedOrders = [
    ...existingOrders,
    order
  ];


  localStorage.setItem(
    "orders",
    JSON.stringify(updatedOrders)
  );


  clearCart();


  alert("Order placed successfully!");


  navigate("/my-orders");

};


  return (

    <div className="container py-5">

      <h1 className="fw-bold mb-4">
        Checkout
      </h1>


      <div className="row">


        {/* Customer Details */}

        <div className="col-md-7">

          <div className="card border-0 shadow-sm p-4">

            <h4 className="fw-bold mb-4">
              Customer Details
            </h4>


            <form onSubmit={placeOrder}>


              {/* Name */}

              <div className="mb-3">

                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Enter your name"
                  required
                />

              </div>


              {/* Email */}

              <div className="mb-3">

                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Enter your email"
                  required
                />

              </div>


              {/* Phone */}

              <div className="mb-3">

                <label className="form-label">
                  Phone
                </label>

                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                  placeholder="Enter phone number"
                  required
                />

              </div>


              {/* Address */}

              <div className="mb-3">

                <label className="form-label">
                  Delivery Address
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  placeholder="Enter delivery address"
                  required
                />

              </div>


              {/* Payment */}

              <div className="mb-4">

                <label className="form-label fw-bold">
                  Payment Method
                </label>


                <div className="form-check">

                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={payment === "COD"}
                    onChange={(e) =>
                      setPayment(e.target.value)
                    }
                  />

                  <label className="form-check-label">
                    Cash on Delivery
                  </label>

                </div>


                <div className="form-check">

                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="Card"
                    checked={payment === "Card"}
                    onChange={(e) =>
                      setPayment(e.target.value)
                    }
                  />

                  <label className="form-check-label">
                    Card
                  </label>

                </div>


                <div className="form-check">

                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={payment === "UPI"}
                    onChange={(e) =>
                      setPayment(e.target.value)
                    }
                  />

                  <label className="form-check-label">
                    UPI
                  </label>

                </div>

              </div>


              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Place Order
              </button>


            </form>

          </div>

        </div>


        {/* Order Summary */}

        <div className="col-md-5">

          <div className="card border-0 shadow-sm p-4">

            <h4 className="fw-bold mb-4">
              Order Summary
            </h4>


            {cart.map((product) => (

              <div
                key={product.id}
                className="d-flex justify-content-between mb-3"
              >

                <div>

                  <strong>
                    {product.name}
                  </strong>

                  <br />

                  <small className="text-muted">
                    Qty: {product.quantity}
                  </small>

                </div>


                <span>
                  ₹{product.price * product.quantity}
                </span>

              </div>

            ))}


            <hr />


            <div className="d-flex justify-content-between">

              <strong>
                Total
              </strong>

              <strong>
                ₹{totalPrice}
              </strong>

            </div>

          </div>

        </div>


      </div>

    </div>
  );
}

export default Checkout;