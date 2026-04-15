import { Router } from "express";
import { login } from "../controllers/auth.controller";
// import { SeedingAdmin } from "../Models/admin.model";

const router = Router();

router.post("/login",login)
// router.post("/login/admin",SeedingAdmin)

export default router ; 