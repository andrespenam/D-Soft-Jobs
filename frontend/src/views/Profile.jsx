import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../contexts/Context";

const Profile = () => {
  const { user, getUser, token, logout } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      logout();
      navigate("/login");
      return;
    }

    getUser(); // carga email, rol y lenguaje
  }, [token]);

  if (!user) return <h2 className="mt-5">Cargando perfil...</h2>;

  return (
    <div className="py-5">
      <h1>
        Bienvenido <span className="fw-bold">{user.email}</span>
      </h1>

      <h3>
        {user.rol} en {user.lenguage}
      </h3>
    </div>
  );
};

export default Profile;
