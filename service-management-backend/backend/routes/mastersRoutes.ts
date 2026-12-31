import express from "express";
import { getMasters, createMaster } from "../controllers/mastersController";

const router = express.Router();

router.get("/:type", getMasters);
router.post("/:type", createMaster);

export default router;
