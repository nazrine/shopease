import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import usersData from "../data/users.json";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    // Check password
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Get existing users
    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || usersData;

    // Check email already exists
    const userExists = existingUsers.some(
      (user) => user.email === email
    );

    if (userExists) {
      alert("Email already registered");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password,
      role: "user"
    };

    // Add new user
    const updatedUsers = [
      ...existingUsers,
      newUser
    ];

    // Save users
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    console.log("New user:", newUser);

    alert("Account created successfully!");

    navigate("/login");
  };


  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow border-0 p-4">

            <h2 className="text-center fw-bold mb-4">
              Create Account
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label className="form-label">
                  Name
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


              <div className="mb-3">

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
                  placeholder="Enter password"
                  required
                />

              </div>


              <div className="mb-3">

                <label className="form-label">
                  Confirm Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Re-enter password"
                  required
                />

              </div>


              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Sign Up
              </button>

            </form>


            <p className="text-center mt-4 mb-0">

              Already have an account?{" "}

              <Link to="/login">
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;