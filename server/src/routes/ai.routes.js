
import express from "express";
import { extractActions } from "../controllers/ai.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/extract", authMiddleware, extractActions);

export default router;
