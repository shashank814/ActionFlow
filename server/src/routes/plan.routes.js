
import express from "express";

import {
  createPlan,
  getPlans,
  getPlanById,
  deletePlan,
} from "../controllers/plan.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createPlan);
router.get("/", getPlans);
router.get("/:id", getPlanById);
router.delete("/:id", deletePlan);

export default router;
