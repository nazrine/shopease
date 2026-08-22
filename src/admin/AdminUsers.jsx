import { useState } from "react";
import usersData from "../data/users.json";
import AdminNavbar from "../components/AdminNavbar";

function AdminUsers() {

  const [users, setUsers] = useState(usersData);

  const deleteUser = (id) => {

    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(updatedUsers);

  };

  return (
    <>
      <AdminNavbar />

      <div className="container py-5">

        <h2 className="fw-bold mb-4">
          Manage Users
        </h2>

        <div className="table-responsive">

          <table className="table table-bordered align-middle">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id}>

                  <td>
                    {user.id}
                  </td>

                  <td>
                    {user.name}
                  </td>

                  <td>
                    {user.email}
                  </td>

                  <td>
                    <span
                      className={
                        user.role === "admin"
                          ? "badge bg-danger"
                          : "badge bg-primary"
                      }
                    >
                      {user.role}
                    </span>
                  </td>

                  <td>

                    {user.role !== "admin" && (

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteUser(user.id)
                        }
                      >
                        Delete
                      </button>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default AdminUsers;