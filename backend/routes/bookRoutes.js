import express from "express";
import { addBook, getBooks } from "../controllers/bookController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, addBook);

router.get("/", getBooks);

export default router;
