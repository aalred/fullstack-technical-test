import {
  CreateTrainerDataDto,
  CreateTrainerResponseDto,
  UpdateTrainerDataDto,
} from "src/types/trainers/trainers.dto";
import api from "./config/api-instance";
import { Trainer } from "src/types/trainers/trainers.entity";

export async function createTrainerService(
  trainerData: CreateTrainerDataDto
): Promise<CreateTrainerResponseDto> {
  const { data } = await api.post<CreateTrainerResponseDto>(
    "/trainers",
    trainerData
  );
  return data;
}

export async function getAllTrainersService(): Promise<Trainer[]> {
  const { data } = await api.get<Trainer[]>("/trainers");
  return data;
}

export async function deleteTrainerService(trainerId: string): Promise<void> {
  await api.delete(`/trainers/${trainerId}`);
}

export async function updateTrainerService(
  trainerId: string,
  updateData: UpdateTrainerDataDto
): Promise<void> {
  await api.put(`/trainers/${trainerId}`, updateData);
}

export async function getTrainersCSVService(): Promise<string> {
  const { data } = await api.get<string>("/trainers/csv");
  return data;
}
