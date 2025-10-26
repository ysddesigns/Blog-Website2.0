import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const AdminDashboard = () => {
  const { user } = useSelector((state) => ({ ...state }));
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          process.env.REACT_APP_BACKEND_URL + "/admin/users",
          {
            headers: { Authorization: `Bearer ${user?.token}` },
          }
        );
        setUsers(res.data);
      } catch (err) {
        setError("Access denied or error fetching users.");
      }
    };
    if (user && (user.role === "admin" || user.role === "superadmin")) {
      fetchUsers();
    }
  }, [user]);

  if (!user || (user.role !== "admin" && user.role !== "superadmin")) {
    return <div>Access denied. Admins only.</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u._id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
