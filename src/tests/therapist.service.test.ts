import * as TherapistService from "../services/therapist.service";
import * as TherapistRepo from "../repositories/therapist.repository";

// Mock the entire therapist.repository module
jest.mock("../repositories/therapist.repository");

const mockFindMany = TherapistRepo.getTherapist as jest.Mock;
const mockCreate = TherapistRepo.createTherapist as jest.Mock;

describe("Therapist Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getTherapists", () => {
    it("should return a list of therapists", async () => {
      const fakeTherapists = [
        { id: 1, bio: "Bio 1", userId: 1, specializations: [] },
        { id: 2, bio: "Bio 2", userId: 2, specializations: [] },
      ];

      mockFindMany.mockResolvedValue(fakeTherapists);

      const page = 1;
      const limit = 10;

      const result = await TherapistService.getTherapists(page, limit);

      expect(mockFindMany).toHaveBeenCalledWith(page, limit);
      expect(result).toEqual(fakeTherapists);
    });
  });

  describe("createTherapist", () => {
    it("should create a therapist and return it", async () => {
      const input = {
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        password: "hashedPassword",
        bio: "Experienced therapist",
        specializationsIds: [1, 2],
      };

      const createdTherapist = {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        role: "THERAPIST",
        therapistProfile: {
          bio: "Experienced therapist",
          specializations: [{ id: 1 }, { id: 2 }],
        },
      };

      mockCreate.mockResolvedValue(createdTherapist);

      const result = await TherapistService.createTherapist(input);

      expect(mockCreate).toHaveBeenCalledWith(input);
      expect(result).toEqual(createdTherapist);
    });
  });
});
