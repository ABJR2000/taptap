import { Router } from "express";
import { createProduct, getProductsByEntrepreneur, getUserProducts } from "../controllers/productController";
import { authenticateToken } from "../middlewares/authMiddleware";


const router = Router();

router.post("/", authenticateToken, createProduct);
router.get("/user", authenticateToken, getUserProducts); // ya no necesita :userId
router.get("/entrepreneur/:id", getProductsByEntrepreneur);
export default router;
