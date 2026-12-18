import { z } from "zod";

export const phoneValidator = z
  .string()
  .min(1, "Le numéro de téléphone est obligatoire")
  .regex(
    /^\+?[1-9]\d{6,14}$/,
    "Le numéro de téléphone est invalide"
  );