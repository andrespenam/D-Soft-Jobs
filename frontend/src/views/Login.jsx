import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../contexts/Context";

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  // 🔥 usamos login() desde useDeveloper
  const { login } = useContext(Context);

  const handleInput = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      return window.alert("Email y password obligatorios.");
    }

    if (!emailRegex.test(form.email)) {
      return window.alert("Formato de email incorrecto.");
    }

    // 🔥 aquí se conecta con tu backend
    const res = await login(form.email, form.password);

    if (!res.ok) {
      return window.alert(res.error || "Credenciales incorrectas");
    }

    window.alert("Ingreso correcto 😀");

    // 🔥 redirigimos al perfil (donde ya estará el usuario cargado)
    navigate("/perfil");
  };

  return (
    <form onSubmit={handleSubmit} className="col-10 col-sm-6 col-md-3 m-auto mt-5">
      <h1>Iniciar Sesión</h1>
      <hr />

      <div className="form-group mt-1">
        <label>Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleInput}
        />
      </div>

      <div className="form-group mt-1">
        <label>Password</label>
        <input
          type="password"
          name="password"
          className="form-control"
          value={form.password}
          onChange={handleInput}
        />
      </div>

      <button className="btn btn-light mt-3" type="submit">
        Iniciar Sesión
      </button>
    </form>
  );
};

export default Login;
