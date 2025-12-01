import { useEffect, useState } from "react";
import { getAllUsers } from "../api/api";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllUsers().then(res => setUsers(res.data));
  }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Users</h2>

      <input
        type="text"
        placeholder="Search user..."
        onChange={e => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name} ({user.username})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
