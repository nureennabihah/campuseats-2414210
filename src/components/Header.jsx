import { useCart } from "../hooks/useCart.js";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useInstallPrompt } from "../hooks/useInstallPrompt.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const { canInstall, install } = useInstallPrompt();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <div className="logo">
        <img src="/icons/pwa-192x192.png" alt="CampusEats logo" />
        <span>CampusEats</span>
      </div>

      <nav className="nav">
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>
        <NavLink to="/orders" className="link">
          My Orders
        </NavLink>
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}

        {role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>}

        {canInstall && (
          <button type="button" className="link" onClick={install}>
            Install App
          </button>
        )}
      </nav>
    </header>
  );
}

export default Header;
