import { useMutation } from "@tanstack/react-query";
import { getTrainersCSVService } from "src/services/trainers.service";

export function useGetTrainersCSV() {
  return useMutation({
    mutationFn: getTrainersCSVService,
  });
}
