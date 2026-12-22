import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { getUser } from "./src/config";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  useLocation(); // makes the navbar refresh when the page changes (after login/logout)
  const user = getUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">CF</span>
          CommunityFix
        </NavLink>

        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Open menu"
        >
          {open ? "Close" : "Menu"}
        </button>

        <div
          className={open ? "nav-links open" : "nav-links"}
          onClick={() => setOpen(false)}
        >
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/reports">Reports</NavLink>

          {user && <NavLink to="/report-problem">Report a Problem</NavLink>}
          {user && user.role === "user" && (
            <NavLink to="/dashboard">My Dashboard</NavLink>
          )}
          {user && user.role === "admin" && (
            <NavLink to="/admin">Admin</NavLink>
          )}

          {!user && <NavLink to="/login">Login</NavLink>}
          {!user && (
            <NavLink to="/register" className="nav-register">
              Register
            </NavLink>
          )}
          {user && (
            <button className="nav-logout" onClick={handleLogout}>
              Logout ({user.fullName.split(" ")[0]})
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
