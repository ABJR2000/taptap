// src/components/FeaturedEntrepreneurs.tsx
import { Link } from "react-router-dom";
import { entrepreneurs } from "../data/emprendedores";
import type { Entrepreneur } from "../data/emprendedores";

const FeaturedEntrepreneurs = () => {
  const featured = entrepreneurs.filter(
    (e: Entrepreneur) => e.followers >= 30 && e.followers < 50
  );

  if (featured.length === 0) return null;

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-cyan-400">
        Ayudá a estos emprendedores a llegar a 50 seguidores
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((e) => {
          const followersNeeded = 50 - e.followers;
          const progress = Math.min((e.followers / 50) * 100, 100);

          return (
            <div
              key={e.id}
              className="bg-gray-900 p-4 rounded-lg text-center hover:scale-105 transition-transform"
            >
              <img
                src={e.profileImage}
                alt={e.name}
                className="w-24 h-24 object-cover rounded-full mx-auto mb-4"
              />
              <h3 className="text-lg font-bold">{e.name}</h3>
              <p className="text-gray-400 text-sm mb-2">{e.description}</p>

              {/* Barra de progreso */}
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div
                  className="bg-cyan-400 h-3 rounded-full"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <p className="text-fuchsia-400 mb-2">
                {e.followers} / 50 seguidores ({followersNeeded} más)
              </p>

              <a
                href={e.tiktokLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold px-4 py-2 rounded-lg inline-block"
              >
                ¡Seguilo en TikTok!
              </a>

              <div className="mt-3">
                <Link
                  to={`/emprendedores/${e.id}`}
                  className="text-cyan-400 hover:underline text-sm"
                >
                  Ver perfil →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeaturedEntrepreneurs;
