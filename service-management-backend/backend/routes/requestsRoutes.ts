import express from "express";
import { createRequest, getAllRequests, getRequestById } from "../controllers/requestsController";

const router = express.Router();

router.get("/", getAllRequests);
router.get("/:id", getRequestById);
router.post("/", createRequest);

export default router;
