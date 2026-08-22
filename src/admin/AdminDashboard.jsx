import { Link } from "react-router-dom";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

import { AuthContext } from "../context/AuthContext";
function AdminDashboard() {

    const { logout } = useContext(AuthContext);

const navigate = useNavigate();

const handleLogout = () => {
  logout();
  navigate("/admin-login");
};

  return (
    <>
      <AdminNavbar />
    <div className="container-fluid py-4">

      <div className="container">

        <h1 className="fw-bold mb-4">
          Admin Dashboard
        </h1>


        {/* Statistics */}

        <div className="row g-4 mb-5">

          <div className="col-md-3">

            <div className="card border-0 shadow-sm p-4">

              <h6 className="text-muted">
                Total Products
              </h6>

              <h2 className="fw-bold">
                25
              </h2>

            </div>

          </div>


          <div className="col-md-3">

            <div className="card border-0 shadow-sm p-4">

              <h6 className="text-muted">
                Total Orders
              </h6>

              <h2 className="fw-bold">
                120
              </h2>

            </div>

          </div>


          <div className="col-md-3">

            <div className="card border-0 shadow-sm p-4">

              <h6 className="text-muted">
                Total Users
              </h6>

              <h2 className="fw-bold">
                85
              </h2>

            </div>

          </div>


          <div className="col-md-3">

            <div className="card border-0 shadow-sm p-4">

              <h6 className="text-muted">
                Revenue
              </h6>

              <h2 className="fw-bold">
                ₹85,000
              </h2>

            </div>

          </div>

        </div>


        {/* Admin Controls */}

        <h3 className="fw-bold mb-3">
          Admin Controls
        </h3>


        <div className="row g-4">


          <div className="col-md-4">

            <Link
              to="/admin/products"
              className="text-decoration-none"
            >

              <div className="card border-0 shadow-sm p-4">

                <h4>📦 Products</h4>

                <p className="text-muted mb-0">
                  Add, edit and delete products
                </p>

              </div>

            </Link>

          </div>


          <div className="col-md-4">

            <Link
              to="/admin/orders"
              className="text-decoration-none"
            >

              <div className="card border-0 shadow-sm p-4">

                <h4>🛍️ Orders</h4>

                <p className="text-muted mb-0">
                  View and manage customer orders
                </p>

              </div>

            </Link>

          </div>


          <div className="col-md-4">

            <Link
              to="/admin/users"
              className="text-decoration-none"
            >

              <div className="card border-0 shadow-sm p-4">

                <h4>👥 Users</h4>

                <p className="text-muted mb-0">
                  View and manage users
                </p>

              </div>

            </Link>

          </div>
          


        </div>

      </div>

    </div>
     </>
  );
}

export default AdminDashboard;