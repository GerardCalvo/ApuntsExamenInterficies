import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
        Inici
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
        Sobre nosaltres
      </NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
        Contacte
      </NavLink>
    </nav>
  );
}

export default Navbar;