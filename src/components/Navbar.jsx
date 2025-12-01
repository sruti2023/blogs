import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: 20,
        background: "#222",
        color: "white",
        position: "fixed",   // 👈 added
        top: 0,              // 👈 added
        left: 0,
        width: "100%",
        zIndex: 1000
      }}
    >
      <Link to="/" style={{ marginRight: 20, color: "white" }}>Home</Link>
      <Link to="/blogs" style={{ marginRight: 20, color: "white" }}>Blogs</Link>
      <Link to="/users" style={{ color: "white" }}>Users</Link>
    </nav>
  );
}
