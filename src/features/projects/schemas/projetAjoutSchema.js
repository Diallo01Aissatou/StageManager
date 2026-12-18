import { z } from "zod";

export const projetAjoutSchema = z
  .object({
    titre: z.string().min(1, "Le titre est obligatoire"),

    description: z.string().optional(),

    dateDebut: z.string().min(1, "La date de début est obligatoire"),

    dateLimite: z.string().min(1, "La date limite est obligatoire"),

    stagiaires: z.array(z.string()).optional(),
  })
  .refine(
    (data) => data.dateLimite >= data.dateDebut,
    {
      message: "La date limite doit être supérieure ou égale à la date de début",
      path: ["dateLimite"],
    }
  );



  