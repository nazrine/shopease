import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import users from "../data/users.json";

import { AuthContext } from "../context/AuthContext";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();

  const savedUsers =
  JSON.parse(localStorage.getItem("users")) || users;

const loggedUser = savedUsers.find(
  (user) =>
    user.email === email &&
    user.password === password
);

  if (!loggedUser) {
    alert("Invalid email or password");
    return;
  }

  login(loggedUser);

  if (loggedUser.role === "admin") {
    navigate("/admin");
  } else {
    navigate("/");
  }
};

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow border-0 p-4">

            <h2 className="text-center fw-bold mb-4">
              Login
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Login
              </button>

            </form>

            <p className="text-center mt-4 mb-0">
              Don't have an account?{" "}
              <Link to="/signup">
                Sign Up
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;