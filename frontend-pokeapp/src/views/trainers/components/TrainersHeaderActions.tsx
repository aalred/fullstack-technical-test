interface TrainersHeaderActionsProps {
  onGetCsv: () => void;
  isGeneratingCsv: boolean;
  onAddClick: () => void;
}

export default function TrainersHeaderActions({
  onGetCsv,
  isGeneratingCsv,
  onAddClick,
}: TrainersHeaderActionsProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onGetCsv}
        disabled={isGeneratingCsv}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400">
        {isGeneratingCsv ? "Generando..." : "Exportar a CSV"}
      </button>
      <button
        onClick={onAddClick}
        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
        Agregar Entrenador
      </button>
    </div>
  );
}
