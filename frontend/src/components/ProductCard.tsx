import React from "react";

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
  whatsappLink?: string;
  instagramLink?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, name, price, whatsappLink, instagramLink }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg p-4 flex flex-col items-center">
      <img src={image} alt={name} className="w-48 h-48 object-cover mb-4 rounded" />
      <h3 className="text-white font-bold text-lg">{name}</h3>
      
      <div className="flex gap-2">
        {whatsappLink && (
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-green-500 px-4 py-2 rounded-lg text-white">
            WhatsApp
          </a>
        )}
        {instagramLink && (
          <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="bg-pink-500 px-4 py-2 rounded-lg text-white">
            Instagram
          </a>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
