import React from "react";
import { useParams } from "react-router-dom";
import { entrepreneurs } from "../data/emprendedores"; // datos reales
import type { Entrepreneur } from "../data/emprendedores"; // solo tipo
import ProductCard from "../components/ProductCard";

const EntrepreneurProfile = () => {
  const { id } = useParams();
  const entrepreneur = entrepreneurs.find((e) => e.id === Number(id));

  if (!entrepreneur) return <p className="text-white p-4">Emprendedor no encontrado</p>;

  const followersNeeded = Math.max(50 - entrepreneur.followers, 0);

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4">
      <div className="flex flex-col items-center mb-8">
        <img
          src={entrepreneur.profileImage}
          alt={entrepreneur.name}
          className="w-40 h-40 object-cover rounded-full mb-4"
        />
        <h1 className="text-3xl font-bold">{entrepreneur.name}</h1>
        <p className="text-gray-300 mb-2">{entrepreneur.description}</p>
        <a
          href={entrepreneur.tiktokLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-400 px-6 py-2 rounded-lg mt-2 text-gray-900 font-bold hover:bg-cyan-500"
        >
          Ver live en TikTok
        </a>
        <p className="text-fuchsia-400 mt-2">
          Necesita {followersNeeded} seguidores más para hacer live
        </p>
        <button className="bg-fuchsia-600 px-6 py-2 rounded-lg mt-2 hover:bg-fuchsia-700 font-bold">
          ¡Seguilo en TikTok!
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-4">Catálogo de productos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entrepreneur.products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

export default EntrepreneurProfile;
