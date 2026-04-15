import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { authenticateRoles } from "../middleware/role.middleware";
import { createRecord, deleteRecord, getRecords, updateRecord } from "../controllers/record.controller";

const router = Router();

router.post("/",authenticate,authenticateRoles("admin"),createRecord);

router.get("/",authenticate,authenticateRoles("admin","analyst","viewer"),getRecords)
router.patch("/:id",authenticate,authenticateRoles("admin"),updateRecord);

router.delete("/:id",authenticate,authenticateRoles("admin"),deleteRecord);

export default router ; 