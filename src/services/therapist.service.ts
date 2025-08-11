import * as TherapistRepo from "../repositories/therapist.repository";

export const getTherapists = async (page: number, limit: number) => {
  return TherapistRepo.getTherapist(page, limit);
};

export const createTherapist = async (data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  bio?: string;
  specializationsIds?: number[];
}) => {
  return TherapistRepo.createTherapist(data);
};
