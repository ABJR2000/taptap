import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
}

const ProductosEmprendedor = () => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:4000/api/products/entrepreneur/${id}`);
        if (!res.ok) throw new Error("Error al obtener productos");
        const data = await res.json();
        setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (err) {
        console.error(err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [id]);

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Productos del emprendedor</h1>
        {loading ? (
          <p>Cargando productos...</p>
        ) : products.length === 0 ? (
          <p>No hay productos para este emprendedor.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-gray-800 p-4 rounded">
                {p.imageUrl && (
                  <img
                    src={
                      p.imageUrl.startsWith("http")
                        ? p.imageUrl
                        : `http://localhost:4000${p.imageUrl}`
                    }
                    alt={p.name}
                    className="w-full h-40 object-cover rounded mb-2"
                  />
                )}
                <h2 className="font-bold text-xl">{p.name}</h2>
                <p>${p.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductosEmprendedor;
