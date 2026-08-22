import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

function AdminNavbar() {

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
  logout();
  navigate("/login");
};

  return (
    <nav className="navbar navbar-dark bg-dark px-4">

      <Link
        to="/admin"
        className="navbar-brand fw-bold"
      >
        Admin Panel
      </Link>

      <div className="d-flex gap-3 align-items-center">

        <Link
          to="/admin"
          className="text-white text-decoration-none"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="text-white text-decoration-none"
        >
          Products
        </Link>

        <Link
          to="/admin/orders"
          className="text-white text-decoration-none"
        >
          Orders
        </Link>

        <Link
          to="/admin/users"
          className="text-white text-decoration-none"
        >
          Users
        </Link>

        <button
          onClick={handleLogout}
          className="btn btn-danger btn-sm"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default AdminNavbar;