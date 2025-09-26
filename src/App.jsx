// src/App.jsx
import { NavLink, Outlet } from "react-router-dom";
import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <nav className="nav">
        <div className="brand">TP3</div>
        <div className="links">
          <NavLink to="/" end className="link">Inicio</NavLink>
          <NavLink to="/contacto" className="link">Contacto</NavLink>
        </div>
      </nav>

      <div className="page">
        <Outlet /> {}
      </div>
    </div>
  );
}

