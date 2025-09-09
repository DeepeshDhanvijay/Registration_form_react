import { useEffect, useState } from "react";

function Dashboard({ user, onLogout }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(allUsers);
  }, []);

  return (
    <div className="container">
      <h2>Hello, {user.name} 👋</h2>
      <button onClick={onLogout}>Logout</button>

      <h3>All Registered Users</h3>
      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
