import TrainersView from "src/views/trainers/Trainers.view";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FullStack Test PokeApp - Entrenadores Pokemon" },
    {
      name: "description",
      content:
        "Gestiona tu lista de entrenadores Pokémon. Crea, edita y visualiza los perfiles de los entrenadores.",
    },
  ];
}

export default function Trainers() {
  return <TrainersView />;
}
