// src/controllers/authController.ts
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "secret123"; // podés poner en .env

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  // Validaciones básicas
  if (!username || username.length < 3 || username.length > 20)
    return res.status(400).json({ error: "Usuario inválido" });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email))
    return res.status(400).json({ error: "Email inválido" });

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!password || !passwordRegex.test(password))
    return res.status(400).json({
      error:
        "Contraseña inválida: mínimo 8 caracteres, mayúsculas, minúsculas y números",
    });

  try {
    const existing = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    });
    if (existing)
      return res.status(400).json({ error: "Usuario o email ya existe" });

    const hashedPassword = await bcrypt.hash(password, 12); // salt más seguro

    // 1️⃣ Crear usuario
    const user = await prisma.user.create({
      data: { username, email, password: hashedPassword },
    });

    // 2️⃣ Crear emprendedor asociado automáticamente
    const entrepreneur = await prisma.entrepreneur.create({
      data: {
        name: username, // o algún valor por defecto
        description: "",
        userId: user.id,
        
      },
    });

    res.status(201).json({
      message: "Usuario y emprendedor creados",
      userId: user.id,
      entrepreneurId: entrepreneur.id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error registrando usuario" });
  }
};


export const login = async (req: Request, res: Response) => {
  const { usernameOrEmail, password } = req.body;

  if (!usernameOrEmail || !password)
    return res.status(400).json({ error: "Campos incompletos" });

  try {
    const user = await prisma.user.findFirst({
      where: { OR: [{ username: usernameOrEmail }, { email: usernameOrEmail }] },
    });

    // Mensaje genérico para seguridad
    if (!user) return res.status(401).json({ error: "Usuario o contraseña incorrecta" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Usuario o contraseña incorrecta" });

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login exitoso",
      token,
      user: { id: user.id, username: user.username },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error iniciando sesión" });
  }
};
