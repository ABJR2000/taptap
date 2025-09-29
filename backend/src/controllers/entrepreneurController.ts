import type { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getEntrepreneurs = async (req: Request, res: Response) => {
  const entrepreneurs = await prisma.entrepreneur.findMany({
    include: { products: true },
  });
  res.json(entrepreneurs);
};

export const getEntrepreneurById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const entrepreneur = await prisma.entrepreneur.findUnique({
    where: { id: Number(id) },
    include: { products: true },
  });
  if (!entrepreneur) return res.status(404).json({ error: "No encontrado" });
  res.json(entrepreneur);
};

export const createEntrepreneur = async (req: Request, res: Response) => {
  const { name, description, profileImage, tiktokLink } = req.body;
  try {
    const newEntrepreneur = await prisma.entrepreneur.create({
      data: { name, description, profileImage, tiktokLink },
    });
    res.status(201).json(newEntrepreneur);
  } catch (error) {
    res.status(400).json({ error: "Error creando emprendedor" });
  }
};
