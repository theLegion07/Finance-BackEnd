import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { authenticateRoles } from "../middleware/role.middleware";
import { getDashboardStats } from "../controllers/dashboard.controller";

const router = Router();

router.get("/",authenticate,authenticateRoles("admin","analyst"),getDashboardStats)

export default router ;