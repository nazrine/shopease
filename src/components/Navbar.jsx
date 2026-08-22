import { Link } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">

      <div className="container">

        <Link className="navbar-brand" to="/">
          ShopEase
        </Link>

        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/products">
            Products
          </Link>
          <Link className="nav-link" to="/wishlist">
            ❤️ Wishlist
          </Link>

          {user && user.role === "user" && (
            <Link className="nav-link" to="/my-orders">
              My Orders
            </Link>
          )}

          <Link className="nav-link" to="/cart">
            Cart
          </Link>

          {!user ? (
            <Link className="nav-link" to="/login">
              Login
            </Link>
          ) : (
            <>
              <span className="nav-link">
                Welcome
              </span>

              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;