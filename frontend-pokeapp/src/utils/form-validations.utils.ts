import { z } from "zod";

const trainerBaseSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido.")
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(50, "El nombre no puede exceder los 50 caracteres."),
  lastName: z
    .string()
    .min(1, "El apellido es requerido.")
    .min(2, "El apellido debe tener al menos 2 caracteres.")
    .max(50, "El apellido no puede exceder los 50 caracteres."),
  phone: z
    .string()
    .min(1, "El teléfono es requerido.")
    .regex(
      /^[0-9]{7,15}$/,
      "El formato del teléfono no es válido (solo números, entre 7 y 15 dígitos)."
    ),
  gymBadges: z
    .number()
    .int("El número de medallas debe ser un entero.")
    .nonnegative("El número de medallas no puede ser un número negativo."),
});

export const createTrainerSchema = trainerBaseSchema;

export const updateTrainerSchema = trainerBaseSchema.partial();

export type CreateTrainerValidation = z.infer<typeof createTrainerSchema>;
export type UpdateTrainerValidation = z.infer<typeof updateTrainerSchema>;
