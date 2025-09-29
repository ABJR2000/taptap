// src/index.ts
import express from "express";
import cors from "cors";
import entrepreneurRoutes from "./routes/entrepreneurs";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/productRoutes"; // <- agregar
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/entrepreneurs", entrepreneurRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes); // <- registrar rutas de products
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));


app.listen(4000, () => {
  console.log("Servidor corriendo en http://localhost:4000");
});
