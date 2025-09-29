import { Router } from "express";
import { createProduct, getProductsByEntrepreneur, getUserProducts } from "../controllers/productController";
import { authenticateToken } from "../middlewares/authMiddleware";
import { upload } from "../middlewares/uploadMiddleware";

const router = Router();

router.post("/", authenticateToken, createProduct);
router.get("/user", authenticateToken, getUserProducts); // <-- nueva ruta
router.get("/entrepreneur/:id", getProductsByEntrepreneur);

router.post(
  "/upload-image",
  upload.single("image"),
  (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    res.json({ imageUrl: `/uploads/${req.file.filename}` });
  }
);
export default router;
