
import { z } from "zod";

export const soumissionSchema = z.object({
  message: z.string().optional(),
});
