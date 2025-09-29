// src/pages/AddProduct.tsx
import { useState } from "react";
import { useUser } from "../context/UserContext";
import Navbar from "../components/Navbar";

const AddProduct = () => {
  const { user } = useUser();
  const [form, setForm] = useState({
    name: "",
    price: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert("Debes estar logueado para agregar un producto");
    setLoading(true);

    try {
      let imageUrl = form.imageUrl;

      console.log(imageUrl)
      // Si hay imagen seleccionada, subirla primero
      if (selectedImageFile) {
        const imageForm = new FormData();
        imageForm.append("image", selectedImageFile);

        const imgRes = await fetch("http://localhost:4000/api/products/upload-image", {
          method: "POST",
          body: imageForm,
        });

        if (!imgRes.ok) throw new Error("Error al subir imagen");
        const imgData = await imgRes.json();
        imageUrl = imgData.imageUrl;
      }

      // Crear el producto con la URL de la imagen
      const res = await fetch("http://localhost:4000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
          imageUrl,
          
        }),
      });

      if (!res.ok) throw new Error("Error al crear producto");
      await res.json();

      alert("Producto agregado ✅");
      setForm({ name: "", price: "", imageUrl: "" });
      setSelectedImageFile(null);
    } catch (err) {
      console.error(err);
      alert("Error al agregar producto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-md mx-auto p-6 flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4">Agregar Producto</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Nombre del producto"
            value={form.name}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Precio"
            value={form.price}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
            required
          />
          <input
            type="url"
            name="imageUrl"
            placeholder="URL de imagen (opcional)"
            value={form.imageUrl}
            onChange={handleChange}
            className="p-3 rounded-lg text-white bg-gray-800"
          />
          <input type="file" name="image" accept="image/*" onChange={handleImageChange} />
          <button
            type="submit"
            className="bg-green-500 px-3 py-2 rounded hover:bg-green-600"
            disabled={loading}
          >
            {loading ? "Enviando..." : "Agregar Producto"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
