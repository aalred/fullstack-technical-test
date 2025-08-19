import { useState } from "react";
import TitleMain from "src/featured/TitleMain";
import { ZodError } from "zod";
import {
  useGetAllTrainers,
  useDeleteTrainer,
  useCreateTrainer,
  useUpdateTrainer,
} from "./hooks/useTrainers";
import { useGetTrainersCSV } from "./hooks/useTrainersCSV";
import { Trainer } from "src/types/trainers/trainers.entity";
import {
  createTrainerSchema,
  updateTrainerSchema,
} from "src/utils/form-validations.utils";
import { CreateTrainerDataDto } from "src/types/trainers/trainers.dto";
import TrainerList from "./components/TrainerList";
import TrainersHeaderActions from "./components/TrainersHeaderActions";
import TrainerForm from "./components/TrainerForm";

export default function TrainersView() {
  const { data: trainers, isLoading, isError } = useGetAllTrainers();
  const { mutate: deleteTrainer, isPending: isDeleting } = useDeleteTrainer();
  const { mutate: getTrainersCSV, isPending: isGeneratingCsv } =
    useGetTrainersCSV();
  const { mutate: createTrainer, isPending: isCreating } = useCreateTrainer();
  const { mutate: updateTrainer, isPending: isUpdating } = useUpdateTrainer();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [formErrors, setFormErrors] = useState<Record<
    string,
    string[] | undefined
  > | null>(null);

  const handleDelete = (trainerId: string, trainerName: string) => {
    if (
      window.confirm(
        `¿Estás seguro de que quieres eliminar al entrenador ${trainerName}?`
      )
    ) {
      deleteTrainer(trainerId);
    }
  };

  const handleGetCsv = () => {
    getTrainersCSV(undefined, {
      onSuccess: (csvData) => {
        const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "entrenadores.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      },
      onError: () => {
        alert("Ocurrió un error al generar el CSV.");
      },
    });
  };

  const handleAddClick = () => {
    setSelectedTrainer(null);
    setIsFormOpen(true);
    setFormErrors(null);
  };

  const handleUpdateClick = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setIsFormOpen(true);
    setFormErrors(null);
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setSelectedTrainer(null);
    setFormErrors(null);
  };

  const handleFormSubmit = (data: CreateTrainerDataDto) => {
    const mutationOptions = {
      onSuccess: () => {
        alert(
          `Entrenador ${selectedTrainer ? "actualizado" : "creado"} con éxito.`
        );
        handleCancelForm();
      },
      onError: () => {
        alert("Ocurrió un error.");
      },
    };

    try {
      setFormErrors(null);
      if (selectedTrainer) {
        updateTrainerSchema.parse(data);
        updateTrainer(
          { trainerId: selectedTrainer._id, updateData: data },
          mutationOptions
        );
      } else {
        createTrainerSchema.parse(data);
        createTrainer(data, mutationOptions);
      }
    } catch (error) {
      if (error instanceof ZodError) {
        setFormErrors(error.flatten().fieldErrors);
      }
    }
  };

  if (isFormOpen) {
    return (
      <TrainerForm
        initialData={selectedTrainer}
        onSubmit={handleFormSubmit}
        onCancel={handleCancelForm}
        isSubmitting={isCreating || isUpdating}
        errors={formErrors}
      />
    );
  }

  return (
    <main>
      <header className="flex flex-col items-center gap-4 mb-8 md:flex-row md:justify-between">
        <TitleMain>Gestionar Entrenadores</TitleMain>
        <TrainersHeaderActions
          onGetCsv={handleGetCsv}
          isGeneratingCsv={isGeneratingCsv}
          onAddClick={handleAddClick}
        />
      </header>

      {isLoading && <p className="text-center">Cargando entrenadores...</p>}
      {isError && (
        <p className="text-center text-red-500">
          Ocurrió un error al cargar los entrenadores.
        </p>
      )}

      {trainers && (
        <TrainerList
          trainers={trainers}
          onUpdateClick={handleUpdateClick}
          onDeleteClick={handleDelete}
          isDeleting={isDeleting}
        />
      )}
    </main>
  );
}
