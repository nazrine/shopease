import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

function AdminOrderDetails() {

  const { id } = useParams();

  const [orders, setOrders] = useState(
  JSON.parse(localStorage.getItem("orders")) || []
);

  useEffect(() => {

    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const foundOrder = savedOrders.find(
      (order) => order.id.toString() === id
    );

    setOrder(foundOrder);

  }, [id]);


  if (!order) {

    return (
      <>
        <AdminNavbar />

        <div className="container py-5 text-center">

          <h3>
            Order not found
          </h3>

          <Link
            to="/admin/orders"
            className="btn btn-primary mt-3"
          >
            Back to Orders
          </Link>

        </div>
      </>
    );
  }


  return (
    <>
      <AdminNavbar />

      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            Order Details
          </h2>

          <Link
            to="/admin/orders"
            className="btn btn-secondary"
          >
            Back to Orders
          </Link>

        </div>


        {/* Customer Details */}

        <div className="card border-0 shadow-sm p-4 mb-4">

          <h4 className="fw-bold mb-3">
            Customer Information
          </h4>

          <p>
            <strong>Name:</strong>{" "}
            {order.customer}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {order.email}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {order.phone}
          </p>

          <p className="mb-0">
            <strong>Address:</strong>{" "}
            {order.address}
          </p>

        </div>


        {/* Order Information */}

        <div className="card border-0 shadow-sm p-4 mb-4">

          <h4 className="fw-bold mb-3">
            Order Information
          </h4>

          <p>
            <strong>Order ID:</strong>{" "}
            #{order.id}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {order.date}
          </p>

          <p>
            <strong>Payment:</strong>{" "}
            {order.payment}
          </p>

          <p>
            <strong>Status:</strong>{" "}

            <span className="badge bg-primary">
              {order.status}
            </span>

          </p>

        </div>


        {/* Products */}

        <div className="card border-0 shadow-sm p-4">

          <h4 className="fw-bold mb-4">
            Ordered Products
          </h4>


          {order.products.map((product) => (

            <div
              key={product.id}
              className="d-flex justify-content-between border-bottom py-3"
            >

              <div>

                <strong>
                  {product.name}
                </strong>

                <div className="text-muted">
                  Quantity: {product.quantity}
                </div>

              </div>

              <strong>
                ₹{product.price * product.quantity}
              </strong>

            </div>

          ))}


          <div className="d-flex justify-content-between mt-4">

            <h5 className="fw-bold">
              Total
            </h5>

            <h5 className="fw-bold">
              ₹{order.total}
            </h5>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminOrderDetails;