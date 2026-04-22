import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

function AppLayout() {
  const { isAuthenticated, authUser, logout } = useAuth();
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("site-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("site-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const getBreadcrumbs = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);
    const breadcrumbs = [{ name: "Home", path: "/" }];

    pathnames.forEach((pathname, index) => {
      const path = `/${pathnames.slice(0, index + 1).join("/")}`;
      let name = pathname.charAt(0).toUpperCase() + pathname.slice(1);

      if (pathname === "courses") name = "Courses";
      else if (pathname === "dashboard") name = "Dashboard";
      else if (pathname === "register") name = "Register";
      else if (pathname === "login") name = "Login";
      else if (pathname.match(/^[a-f\d]{24}$/i)) name = "Details";

      breadcrumbs.push({ name, path });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/courses" className="brand">
          <h1>Online Course Platform</h1>
        </Link>

        <div className="topbar-actions">
          <nav className="nav-links">
            <NavLink to="/courses">Courses</NavLink>
            {isAuthenticated && <NavLink to="/profile">Profile</NavLink>}
            {isAuthenticated && authUser?.role === "student" && (
              <NavLink to="/dashboard">Dashboard</NavLink>
            )}
            {isAuthenticated && authUser?.role === "instructor" && (
              <span className="user-role">Instructor</span>
            )}
            {!isAuthenticated && <NavLink to="/login">Login</NavLink>}
            {!isAuthenticated && <NavLink to="/register">Register</NavLink>}
            {isAuthenticated && (
              <div className="user-menu">
                <span className="user-greeting">Hi, {authUser?.name}</span>
                <button type="button" className="link-button" onClick={logout}>
                  Logout
                </button>
              </div>
            )}
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color mode"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </header>

      {breadcrumbs.length > 1 && (
        <nav className="breadcrumb-nav">
          <div className="breadcrumb-container">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.path}>
                {index > 0 && <span className="breadcrumb-separator">›</span>}
                {index === breadcrumbs.length - 1 ? (
                  <span className="breadcrumb-current">{crumb.name}</span>
                ) : (
                  <Link to={crumb.path} className="breadcrumb-link">
                    {crumb.name}
                  </Link>
                )}
              </span>
            ))}
          </div>
        </nav>
      )}

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
