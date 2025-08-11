import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

export const getTherapist = async (page: number, limit: number) => {
  const skip = (page - 1) * limit;

  const therapists = await prisma.therapistProfile.findMany({
    // skip : skip
    skip,
    take: limit,
    orderBy: { id: "asc" },
  });
  console.log("Therapist Console", therapists);

  return therapists;
};

// model User {
//   id        Int      @id @default(autoincrement())
//   firstName String
//   lastName  String
//   email     String   @unique
//   password  String
//   role      Role     @default(PATIENT)
//   createdAt DateTime @default(now())
//   updatedAt DateTime @updatedAt

//   therapistProfile TherapistProfile?
// }

// model TherapistProfile {
//   id              Int             @id @default(autoincrement())
//   userId          Int             @unique
//   specializations Specialzation[]
//   bio             String?
//   user            User            @relation(fields: [userId], references: [id])
// }
export const createTherapist = async (data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  bio?: string;
  specializationsIds?: number[];
}) => {
  return await prisma.user.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password, // Make sure this is hashed before saving!
      role: "THERAPIST", // Set the role explicitly

      therapistProfile: {
        create: {
          bio: data.bio ?? null,
          specializations: {
            connect: data.specializationsIds?.map((id) => ({ id })) || [],
          },
        },
      },
    },
    include: {
      therapistProfile: {
        include: {
          specializations: true,
        },
      },
    },
  });
};

//
