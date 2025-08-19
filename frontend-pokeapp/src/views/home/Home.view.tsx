import TitleMain from "src/featured/TitleMain";
import HomeCard from "./components/HomeCard";

export default function HomeView() {
  return (
    <section className="flex flex-col items-center justify-center py-8">
      <TitleMain>¿Qué quieres hacer hoy?</TitleMain>

      <div className="grid w-full max-w-xs grid-cols-1 gap-10 mx-auto my-10 sm:max-w-md md:max-w-4xl md:grid-cols-2">
        <HomeCard
          to="/pokedex"
          imgSrc="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
          imgAlt="Bulbasaur"
          buttonText="Ver Pokédex"
          buttonColorClass="bg-red-600 hover:bg-red-700"
          moduleText="Módulo 1"
        />

        <HomeCard
          to="/entrenadores-pokemon"
          imgSrc="https://archives.bulbagarden.net/media/upload/2/2b/Red_PO.png"
          imgAlt="Red"
          buttonText="Gestionar Entrenadores"
          buttonColorClass="bg-blue-600 hover:bg-blue-700"
          moduleText="Módulo 2"
        />
      </div>
    </section>
  );
}
