import { Trainer } from "./trainers.entity";

export type CreateTrainerDataDto = Omit<Trainer, "_id">;

export type UpdateTrainerDataDto = Partial<CreateTrainerDataDto>;

export interface CreateTrainerResponseDto {
  message: string;
  trainerId: string;
}
