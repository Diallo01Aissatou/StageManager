
import { z } from "zod";

export const rejetSchema = z.object({
  motif: z
    .string()
    .trim()
    .min(1, "Le motif du rejet est obligatoire"),
});
