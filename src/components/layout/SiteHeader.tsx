import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Plus, Sun, X } from "lucide-react";
import { useStore } from "../../lib/store";

interface Props {
  dark: boolean;
  onToggleTheme: () => void;
}

export function SiteHeader({ dark, onToggleTheme }: Props) {
  const { saved } = useStore();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);

  // Close the mobile menu whenever the route changes.
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMenu(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="wordmark">
          rent a baby<span>.</span>
          <small>little people. big connections.</small>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Find a family
          </NavLink>
          <NavLink to="/saved">
            Saved
            {saved.length > 0 && (
              <span className="nav-count">{saved.length}</span>
            )}
          </NavLink>
          <NavLink to="/mine">My listings</NavLink>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle icon-button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/post" className="button primary header-post">
            <Plus size={17} />
            Post a sitting request
          </Link>
          <button
            className="mobile-menu icon-button"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav className="mobile-dropdown">
          <Link to="/safety">Safety tips</Link>
          <Link to="/about">About us</Link>
        </nav>
      )}
    </header>
  );
}
