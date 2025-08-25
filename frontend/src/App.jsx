import { NavLink, Outlet } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "./auth/Auth.jsx";

export const App = () => {
  const {isLoggedIn}=useAuth();
  return (
    <>
      <nav className="navbar">
        <div className="logo">MyApp</div>
        <div className="nav-links">
           <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
          {isLoggedIn ? <NavLink to="/logout" className="nav-link">
            Logout 
          </NavLink>: 
          <><NavLink to="/register" className="nav-link">
            Register
          </NavLink>
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
          </>
          }
        </div>
      </nav>

      <main className="content">
        {/* Homepage content */}
        <section className="home">
          <h1>Welcome to MyApp 🚀</h1>
          <p>
            A simple and modern platform where you can register, log in, and
            explore exciting features.
          </p>
          <button className="cta-btn">Get Started</button>
        </section>

        <Outlet />
      </main>
    </>
  );
};
