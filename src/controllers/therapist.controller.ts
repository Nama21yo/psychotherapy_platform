import { Request, Response } from "express";
import * as TherapistService from "../services/therapist.service";

export const getTherapists = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const therapists = await TherapistService.getTherapists(page, limit);
    res.json(therapists);
  } catch (error) {
    console.error("Error fetching therapists:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const createTherapist = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, bio, specializationsIds } =
      req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // TODO: hash password here before passing
    const therapist = await TherapistService.createTherapist({
      firstName,
      lastName,
      email,
      password,
      bio,
      specializationsIds,
    });

    res.status(201).json(therapist);
  } catch (error) {
    console.error("Error creating therapist:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
