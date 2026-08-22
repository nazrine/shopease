import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../context/AuthContext";

function MyOrders() {
const { user } = useContext(AuthContext);

const [orders, setOrders] = useState([]);
  

  useEffect(() => {

  const savedOrders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];


  const myOrders = savedOrders.filter(
    (order) =>
      order.email === user.email
  );


  setOrders(myOrders);

}, [user]);

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        My Orders
      </h2>

      {orders.length === 0 ? (

        <div className="text-center py-5">

          <h5>
            No orders yet
          </h5>

          <p className="text-muted">
            Your placed orders will appear here.
          </p>

        </div>

      ) : (

        <div className="table-responsive">

          <table className="table table-bordered align-middle">

            <thead className="table-dark">

              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr key={order.id}>

                  <td>
                    #{order.id}
                  </td>

                  <td>
                    {order.date}
                  </td>

                  <td>
                    ₹{order.total}
                  </td>

                  <td>

                    <span className="badge bg-primary">
                      {order.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default MyOrders;