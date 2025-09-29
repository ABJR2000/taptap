import { useEffect, useState } from "react";
import Button from "../components/Button";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

interface Entrepreneur {
  id: number;
  name: string;
  description: string;
  profileImage: string;
  tiktokLink: string;
}

const Home = () => {
  const navigate = useNavigate();
  const [entrepreneurs, setEntrepreneurs] = useState<Entrepreneur[]>([]);

  // cargar emprendedores desde el backend
  useEffect(() => {
    fetch("http://localhost:4000/api/entrepreneurs")
      .then((res) => res.json())
      .then((data) => setEntrepreneurs(data))
      .catch((err) => console.error("Error cargando emprendedores:", err));
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen text-white flex flex-col">
      <Navbar />
      <div className="flex flex-col flex-1 items-center justify-center px-4">
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-snug">
            ¿Te bloquean los lives? <br />
            Seguí mostrando y difundiendo tus productos aquí.
          </h1>
          <p className="text-cyan-400 text-2xl md:text-3xl mb-12">
            Mostrá tus productos sin bloqueos. Tocá, mirá y compartí: tu live sigue vivo.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
            <Button
              text="Descubrí emprendedores"
              onClick={() => navigate("/emprendedores")}
              type="primary"
            />
            <Button
              text="Sumate y cargá tu catálogo"
              onClick={() => navigate("/registro")}
              type="secondary"
            />
          </div>

          {/* Sección de emprendedores */}
<div className="mt-12">
  <h2 className="text-3xl font-bold mb-8">Emprendedores destacados</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    {entrepreneurs.length === 0 ? (
      <p className="text-gray-400 col-span-full">
        Todavía no hay emprendedores cargados 🚀
      </p>
    ) : (
      entrepreneurs.map((e) => (
  <div
    key={e.id}
    className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
  >
    <img
      src={e.profileImage}
      alt={e.name}
      className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-cyan-400"
    />
    <h3 className="text-xl font-semibold">{e.name}</h3>
    <p className="text-gray-400 text-sm mb-4">{e.description}</p>

    <div className="flex flex-col gap-2">
      <a
        href={e.tiktokLink}
        target="_blank"
        rel="noopener noreferrer"
        className="text-fuchsia-500 hover:text-fuchsia-400 font-bold"
      >
        Ver en TikTok
      </a>

      <button
        onClick={() => navigate(`/productos/${e.id}`)}
        className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2 px-4 rounded"
      >
        Ver productos
      </button>
    </div>
  </div>
      ))
    )}
  </div>
</div>

        </div>
      </div>
    </div>
  );
};

export default Home;
