// routes/formRoutes.js
import { Router } from "express";
import { handleFormSubmit } from "../controllers/formController.js";

const router = Router();

// POST /api/form
router.post("/", handleFormSubmit);

export default router;
