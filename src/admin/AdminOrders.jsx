import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import { Link } from "react-router-dom";

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        const savedOrders =
            JSON.parse(localStorage.getItem("orders")) || [];

        setOrders(savedOrders);

    }, []);
    const updateStatus = (id, newStatus) => {

        const updatedOrders = orders.map((order) => {

            if (order.id === id) {

                return {
                    ...order,
                    status: newStatus
                };

            }

            return order;
        });

        setOrders(updatedOrders);

        localStorage.setItem(
            "orders",
            JSON.stringify(updatedOrders)
        );
    };


    return (
        <>
            <AdminNavbar />

            <div className="container py-5">

                <h2 className="fw-bold mb-4">
                    Manage Orders
                </h2>

                <div className="table-responsive">

                    <table className="table table-bordered align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {orders.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center"
                                    >
                                        No orders found
                                    </td>
                                </tr>

                            ) : (

                                orders.map((order) => (

                                    <tr key={order.id}>

                                        <td>
                                            #{order.id}
                                        </td>

                                        <td>
                                            {order.customer}
                                        </td>

                                        <td>
                                            {order.date}
                                        </td>

                                        <td>
                                            ₹{order.total}
                                        </td>

                                        <td>

                                            <select
                                                className="form-select form-select-sm"
                                                value={order.status}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        order.id,
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="Pending">
                                                    Pending
                                                </option>

                                                <option value="Confirmed">
                                                    Confirmed
                                                </option>

                                                <option value="Shipped">
                                                    Shipped
                                                </option>

                                                <option value="Delivered">
                                                    Delivered
                                                </option>

                                            </select>

                                        </td>

                                        <td>
                                            <Link
                                                to={`/admin/orders/${order.id}`}
                                                className="btn btn-primary btn-sm"
                                            >
                                                View
                                            </Link>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
        </>
    );
}

export default AdminOrders;