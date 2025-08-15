import express from "express";
import { createCourse, deleteCourse } from "../controllers/courseController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, createCourse);
router.delete("/:id", protect, adminOnly, deleteCourse);

export default router;
