import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllTrainersService,
  createTrainerService,
  updateTrainerService,
  deleteTrainerService,
} from "src/services/trainers.service";
import {
  CreateTrainerDataDto,
  UpdateTrainerDataDto,
} from "src/types/trainers/trainers.dto";

export function useGetAllTrainers() {
  return useQuery({
    queryKey: ["trainers"],
    queryFn: getAllTrainersService,
  });
}

export function useCreateTrainer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (trainerData: CreateTrainerDataDto) =>
      createTrainerService(trainerData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
    },
  });
}

export function useUpdateTrainer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      trainerId,
      updateData,
    }: {
      trainerId: string;
      updateData: UpdateTrainerDataDto;
    }) => updateTrainerService(trainerId, updateData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
    },
  });
}

export function useDeleteTrainer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (trainerId: string) => deleteTrainerService(trainerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
    },
  });
}
