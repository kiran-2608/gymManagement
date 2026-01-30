import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
    addMember,
    getMembers,
    updateMember,
    deleteMember,
    bulkDeleteMembers
} from "../controllers/member.controller.js";

const router = express.Router();

router.get("/", verifyToken, getMembers);
router.post("/add", verifyToken, addMember);
router.put("/update/:id", verifyToken, updateMember);
router.delete("/:id", verifyToken, deleteMember);
router.post("/bulk-delete", verifyToken, bulkDeleteMembers);

export default router;
