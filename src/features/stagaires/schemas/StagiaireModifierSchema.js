import { stagiaireBaseSchema} from "./StagiairesSchemas";

export const stagiaireModifierSchema = stagiaireBaseSchema.omit({
  password: true,
});