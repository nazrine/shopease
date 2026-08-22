import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import users from "../data/users.json";

import { AuthContext } from "../context/AuthContext";

function AdminLogin() {

    console.log("ADMIN LOGIN PAGE LOADED");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();


  const handleSubmit = (e) => {

  console.log("SUBMIT WORKING");

  e.preventDefault();

  const admin = users.find(
    (user) =>
      user.email === email &&
      user.password === password &&
      user.role === "admin"
  );

  console.log("Admin found:", admin);

  if (!admin) {
    alert("Invalid admin credentials");
    return;
  }

  login(admin);

  console.log("LOGIN SUCCESS");

  navigate("/admin");
};

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow border-0 p-4">

            <h2 className="text-center fw-bold mb-2">
              Admin Login
            </h2>

            <p className="text-center text-muted mb-4">
              Login to access admin panel
            </p>


            <form onSubmit={handleSubmit}>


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
                  placeholder="Admin email"
                  required
                />

              </div>


              <div className="mb-4">

                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Admin password"
                  required
                />

              </div>


              <button
                type="submit"
                className="btn btn-dark w-100"
              >
                Admin Login
              </button>


            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;