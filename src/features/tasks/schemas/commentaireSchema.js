
import { z } from "zod";

export const commentaireSchema = z.object({
  texte: z
    .string()
    .trim()
    .min(1, "Le commentaire est obligatoire"),
});
