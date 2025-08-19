import { Trainer } from "src/types/trainers/trainers.entity";

interface TrainerListProps {
  trainers: Trainer[];
  onUpdateClick: (trainer: Trainer) => void;
  onDeleteClick: (trainerId: string, trainerName: string) => void;
  isDeleting: boolean;
}

export default function TrainerList({
  trainers,
  onUpdateClick,
  onDeleteClick,
  isDeleting,
}: TrainerListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {trainers.map((trainer) => (
        <div
          key={trainer._id}
          className="bg-white border border-gray-200 rounded-lg shadow-md p-6 flex flex-col">
          <h3 className="text-xl font-bold capitalize mb-2">
            {trainer.name} {trainer.lastName}
          </h3>
          <p className="text-gray-600 mb-1">
            <span className="font-semibold">Teléfono:</span> {trainer.phone}
          </p>
          <p className="text-gray-600 mb-4">
            <span className="font-semibold">Medallas:</span> {trainer.gymBadges}
          </p>
          <div className="mt-auto flex justify-end gap-2">
            <button
              onClick={() => onUpdateClick(trainer)}
              className="px-3 py-1 border-2 border-amber-600 text-amber-700 font-semibold rounded-md hover:bg-amber-600 hover:text-white transition-colors text-sm">
              Actualizar
            </button>
            <button
              onClick={() => onDeleteClick(trainer._id, trainer.name)}
              disabled={isDeleting}
              className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400 text-sm">
              {isDeleting ? "Eliminando..." : "Eliminar"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}