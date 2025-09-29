import { useState } from "react";
import { entrepreneurs } from "../data/emprendedores";
import type { Entrepreneur } from "../data/emprendedores"; 
import { Link } from "react-router-dom";
import FeaturedEntrepreneurs from "./FeaturedEntrepreneurs";

const EntrepreneurList = () => {
  const [search, setSearch] = useState("");

  const filtered = entrepreneurs.filter((e: Entrepreneur) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4">
      <h1 className="text-3xl font-bold mb-6">Emprendedores</h1>
      
      <input
        type="text"
        placeholder="Buscar emprendedor..."
        className="p-2 rounded-lg mb-6 w-full max-w-md text-gray-900"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🔹 Grid normal de emprendedores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((e: Entrepreneur) => (
          <Link key={e.id} to={`/emprendedores/${e.id}`}>
            <div className="bg-gray-800 rounded-lg overflow-hidden p-4 flex flex-col items-center hover:scale-105 transition-transform">
              <img
                src={e.profileImage}
                alt={e.name}
                className="w-32 h-32 object-cover rounded-full mb-4"
              />
              <h2 className="text-xl font-bold mb-2">{e.name}</h2>
              <p className="text-gray-300">{e.description}</p>
              <p className="text-cyan-400 mt-2">Seguidores: {e.followers}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* 🔹 Sección separada de destacados */}
      <FeaturedEntrepreneurs />
    </div>
  );
};

export default EntrepreneurList;
