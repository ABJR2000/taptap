import { Router } from "express";
import {
  createEntrepreneur,
  getEntrepreneurById,
  getEntrepreneurs,
} from "../controllers/entrepreneurController";

const router = Router();

router.get("/", getEntrepreneurs);
router.get("/:id", getEntrepreneurById);
router.post("/", createEntrepreneur);

export default router;
