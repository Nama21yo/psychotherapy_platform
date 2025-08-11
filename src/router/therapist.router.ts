import express from "express";
import * as TherapistController from "../controllers/therapist.controller";

const router = express.Router();

router.get("/", TherapistController.getTherapists);
router.post("/", TherapistController.createTherapist);

export default router;
