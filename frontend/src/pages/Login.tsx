import { useState } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log(data); 
      if (res.ok) {
        // Guardar token y usuario en contexto
        localStorage.setItem("token", data.token);
        setUser({ id: data.user.id, username: data.user.username });

        alert("Login exitoso!");
        navigate("/"); // redirigir al home
      } else {
        alert(data.error || "Error en login");
      }
    } catch (err) {
      console.error(err);
      alert("Error de conexión");
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-md mx-auto p-6 flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4">Iniciar sesión</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="usernameOrEmail"
            placeholder="Usuario o Email"
            value={form.usernameOrEmail}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <Button text="Ingresar" type="primary" />
        </form>
      </div>
    </div>
  );
};

export default Login;
