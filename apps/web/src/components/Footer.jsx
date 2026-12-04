import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-base">
        <Link to="/" className="brand footer-brand">Inventra</Link>
        <nav aria-label="Navegación del pie">
          <Link to="/#catalogo">Servicios</Link>
          <Link to="/login">Iniciar sesión</Link>
        </nav>
        <p className="footer-copy">© {year} Inventra</p>
      </div>
    </footer>
  );
}
