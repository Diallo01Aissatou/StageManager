import { z } from "zod";

import { dateValidator } from "../../../utils/dataValidator";
import { phoneValidator } from "../../../utils/phoneValidator";
export const stagiaireBaseSchema = z.object({
  nom: z.string().min(1, "Le nom est obligatoire"),

  prenom: z.string().min(1, "Le prénom est obligatoire"),

  email: z
    .string()
    .min(1, "L'adresse email est obligatoire")
    .pipe(z.email("Adresse email invalide")),

  password: z.string()
    .min(1, "Le mot de passe est obligatoire")
    .min(6, "Le mot de passe doit contenir au moins 6 caractères"),

  telephone: phoneValidator,

  dateDebut: z.string().min(1, "La date de début est obligatoire"),

  dateFin: z.string().min(1, "La date de fin est obligatoire"),

  domaineFormation: z.string().min(1, "Le domaine de formation est obligatoire"),

  statut: z.string().min(1, "Le statut est obligatoire"),
})

export const stagiaireSchema = stagiaireBaseSchema.refine(
  (data) => dateValidator(data.dateDebut, data.dateFin),
  {
    message: "La date de fin doit être postérieure à la date de début",
    path: ["dateFin"],
  }
);