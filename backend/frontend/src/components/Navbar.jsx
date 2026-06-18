import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
function Navbar() {

  const navigate = useNavigate();

  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {

  logout();

  navigate("/login");

};

  return (

    <nav
      style={{
        background: "#24292e",
        padding: "15px",
        display: "flex",
        gap: "20px",
        alignItems: "center",
      }}
    >

      <Link to="/" style={{ color: "white" }}>
        Home
      </Link>

      {!isLoggedIn && (
        <>
          <Link to="/login" style={{ color: "white" }}>
            Login
          </Link>

          <Link to="/register" style={{ color: "white" }}>
            Register
          </Link>
        </>
      )}

      {isLoggedIn && (
        <>
          <Link to="/upload" style={{ color: "white" }}>
            Upload
          </Link>

          <Link to="/documents" style={{ color: "white" }}>
            Documents
          </Link>

          <Link to="/chat" style={{ color: "white" }}>
            AI Chat
          </Link>

          <button
            onClick={handleLogout}
            style={{
              marginLeft: "auto",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </>
      )}

    </nav>

  );

}

export default Navbar;