import { useState, useEffect } from "react";
import { ENDPOINT } from "../config/constans";

const useDeveloper = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // guardar token global
  const saveToken = (tk) => {
    setToken(tk);
    localStorage.setItem("token", tk);
  };

  // cerrar sesión
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  // LOGIN → POST /login
  const login = async (email, password) => {
    try {
      const res = await fetch(ENDPOINT.login, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        saveToken(data.token);
        await getUser(data.token); // carga el usuario
        return { ok: true };
      }

      return { ok: false, error: data.error };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  };

  // REGISTRO → POST /usuarios
  const register = async (email, password, rol, lenguage) => {
    try {
      const res = await fetch(ENDPOINT.users, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rol, lenguage }),
      });

      const data = await res.json();
      return data;
    } catch (error) {
      return { error: error.message };
    }
  };

  // GET PERFIL AUTENTICADO → GET /usuarios
  const getUser = async (tk = token) => {
    if (!tk) return;

    try {
      const res = await fetch(ENDPOINT.users, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${tk}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data);
      }

      return data;
    } catch (error) {
      console.log("Error obteniendo usuario:", error);
    }
  };

  // Si tengo token al cargar, obtengo usuario
  useEffect(() => {
    if (token) getUser(token);
  }, [token]);

  return {
    user,
    token,
    login,
    register,
    logout,
    getUser,
  };
};

export default useDeveloper;
