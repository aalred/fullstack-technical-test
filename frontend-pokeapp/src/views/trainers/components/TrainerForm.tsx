import { FormEvent, useEffect, useState } from "react";
import FormField from "src/featured/FormField";
import TitleMain from "src/featured/TitleMain";
import { CreateTrainerDataDto } from "src/types/trainers/trainers.dto";
import { Trainer } from "src/types/trainers/trainers.entity";

interface TrainerFormProps {
  initialData?: Trainer | null;
  onSubmit: (data: CreateTrainerDataDto) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  errors: Record<string, string[] | undefined> | null;
}

export default function TrainerForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
  errors,
}: TrainerFormProps) {
  const [formData, setFormData] = useState<CreateTrainerDataDto>({
    name: "",
    lastName: "",
    phone: "",
    gymBadges: 0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        lastName: initialData.lastName,
        phone: initialData.phone,
        gymBadges: initialData.gymBadges,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isUpdateMode = !!initialData;

  return (
    <div className="max-w-2xl mx-auto">
      <TitleMain>
        {isUpdateMode ? "Actualizar" : "Agregar"} Entrenador
      </TitleMain>
      <form
        onSubmit={handleSubmit}
        className="mt-8 p-8 bg-white rounded-lg shadow-md space-y-6">
        <FormField
          label="Nombre"
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          error={errors?.name?.[0]}
        />
        <FormField
          label="Apellido"
          id="lastName"
          name="lastName"
          type="text"
          value={formData.lastName}
          onChange={handleChange}
          error={errors?.lastName?.[0]}
        />
        <FormField
          label="Teléfono"
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          error={errors?.phone?.[0]}
        />
        <FormField
          label="Medallas de Gimnasio"
          id="gymBadges"
          name="gymBadges"
          type="number"
          value={formData.gymBadges}
          onChange={handleChange}
          min="0"
          error={errors?.gymBadges?.[0]}
        />
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 disabled:opacity-50">
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400">
            {isSubmitting
              ? "Guardando..."
              : isUpdateMode
                ? "Actualizar Entrenador"
                : "Crear Entrenador"}
          </button>
        </div>
      </form>
    </div>
  );
}
