import HomeView from "src/views/home/Home.view";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FullStack Test PokeApp - Inicio" },
    { name: "description", content: "Bienvenido a la PokeApp. Explora la Pokédex y gestiona a tus entrenadores Pokémon." },
  ];
}

export default function Home() {
  return <HomeView />;
}
