
import express from "express";
import { updateTask } from "../controllers/task.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.patch("/:id", authMiddleware, updateTask);

export default router;
