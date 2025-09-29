import { useState } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Registro = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    description: "",
    profileImage: "",
    tiktokLink: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ Crear usuario
      const userRes = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
        }),
      });

      if (!userRes.ok) {
        const data = await userRes.json();
        throw new Error(data.error || "Error al registrar usuario");
      }

      const userData = await userRes.json();

      // 2️⃣ Crear emprendedor asociado al usuario
      const entrepreneurRes = await fetch(
        "http://localhost:4000/api/entrepreneurs",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            description: form.description,
            profileImage: form.profileImage,
            tiktokLink: form.tiktokLink,
            userId: userData.userId,
          }),
        }
      );

      if (!entrepreneurRes.ok) {
        throw new Error("Error al registrar emprendedor");
      }

      await entrepreneurRes.json();

      // Guardar usuario en contexto y localStorage
      localStorage.setItem(
        "token",
        userData.token || "" // si tu backend devuelve token al registrar
      );
      setUser({ id: userData.userId, username: form.username });

      alert("🎉 Registro exitoso. Ya sos parte de Tap Tap 🚀");
      navigate("/"); // redirigir al home
    } catch (err) {
      console.error(err);
      alert("❌ Hubo un error en el registro: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Registro de emprendedor</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={form.username}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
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
          <input
            type="text"
            name="name"
            placeholder="Nombre del emprendimiento"
            value={form.name}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <textarea
            name="description"
            placeholder="Descripción"
            value={form.description}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <input
            type="url"
            name="profileImage"
            placeholder="URL de imagen de perfil"
            value={form.profileImage}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
          />
          <input
            type="url"
            name="tiktokLink"
            placeholder="Link a tu perfil de TikTok"
            value={form.tiktokLink}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
          />
          <Button
            text={loading ? "Enviando..." : "Enviar registro"}
            type="secondary"
          />
        </form>
      </div>
    </div>
  );
};

export default Registro;
