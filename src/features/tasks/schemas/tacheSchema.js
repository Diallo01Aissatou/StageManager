
import { z } from "zod";

export const tacheSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(1, "Le titre est obligatoire"),

  description: z
    .string()
    .optional(),

  echeance: z
    .string()
    .optional()
    .or(z.literal("")),

  statut: z.enum([
    "A_FAIRE",
    "EN_COURS",
    "EN_ATTENTE_VALIDATION",
    "TERMINE",
  ]).optional(),

  projet: z
    .string()
    .min(1, "Le projet est obligatoire"),

  stagiaire: z
    .string()
    .nullable()
    .optional(),
});
