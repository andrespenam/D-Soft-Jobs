import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Context from "../contexts/Context";

const Navigation = () => {
  const navigate = useNavigate();

  // 👇 usamos user y logout desde useDeveloper
  const { user, logout } = useContext(Context);

  const handleLogout = () => {
    logout();       // limpia token + usuario
    navigate("/");  // vuelve a inicio
  };

  return (
    <nav className="navbar">
      <span className="logo">SJ</span>

      <div className="opciones">
        <span className="me-3">
          <Link to="/">
            Inicio <i className="fa-solid fa-house ms-2" />
          </Link>
        </span>

        {!user ? (
          <>
            <Link to="/registrarse" className="btn m-1 register-btn">
              Registrarse
            </Link>
            <Link to="/login" className="btn login-btn">
              Iniciar Sesión
            </Link>
          </>
        ) : (
          <>
            <Link to="/perfil" className="btn m-1 btn-light">
              Mi Perfil
            </Link>
            <button onClick={handleLogout} className="btn btn-danger">
              Salir
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
