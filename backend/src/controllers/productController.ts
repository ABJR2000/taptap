// src/controllers/productController.ts
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/authMiddleware";


const prisma = new PrismaClient();

// Crear producto
export const createProduct = async (req: AuthRequest, res: Response) => {
  const { name, price, imageUrl } = req.body;

  if (!req.user) return res.status(401).json({ error: "Usuario no autenticado" });
  if (!name || !price) return res.status(400).json({ error: "Faltan campos" });

  try {
    // Buscar el entrepreneur asociado al usuario
    const entrepreneur = await prisma.entrepreneur.findUnique({
      where: { userId: req.user.userId },
    });

    if (!entrepreneur)
      return res.status(400).json({ error: "No se encontró un emprendedor para este usuario" });

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        imageUrl,
        entrepreneurId: entrepreneur.id,
      },
    });

    res.status(201).json({ message: "Producto creado", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando producto" });
  }
};

// Obtener productos del usuario
export const getUserProducts = async (req: AuthRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ error: "Usuario no autenticado" });

  try {
    const entrepreneur = await prisma.entrepreneur.findUnique({
      where: { userId: req.user.userId },
    });

    if (!entrepreneur)
      return res.status(400).json({ error: "No se encontró un emprendedor para este usuario" });

    const products = await prisma.product.findMany({
      where: { entrepreneurId: entrepreneur.id },
    });

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo productos" });
  }
};


export const getProductsByEntrepreneur = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const products = await prisma.product.findMany({
      where: { entrepreneurId: parseInt(id) },
    });

    res.json({ products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo productos" });
  }
};