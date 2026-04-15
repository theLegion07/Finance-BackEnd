import { Router } from "express";
import { createUser, GetUser } from "../controllers/user.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authenticateRoles } from "../middleware/role.middleware";

const router = Router();

router.post("/",authenticate,authenticateRoles("admin"),createUser);
router.get("/",authenticate,authenticateRoles("admin"),GetUser);

export default router ;