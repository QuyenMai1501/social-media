import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{ padding: 12, background: "#222", color: "#fff" }}>
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
        <Link
          to="/"
          style={{ color: "#fff", textDecoration: "none", fontWeight: 700 }}>
          Social Test
        </Link>
        <nav>
          <Link to="/" style={{ color: "#fff", marginRight: 12 }}>
            Home
          </Link>
          <Link to="/profile" style={{ color: "#fff" }}>
            Profile
          </Link>
        </nav>
      </div>
    </header>
  );
}
