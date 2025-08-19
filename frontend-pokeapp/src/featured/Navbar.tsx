import { Link } from "react-router";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-red-600">
          PokeApp
        </Link>
        <div className="space-x-6">
          <Link
            to="/pokedex"
            className="text-gray-600 hover:text-red-600 transition-colors font-medium">
            Pokedex
          </Link>
          <Link
            to="/entrenadores-pokemon"
            className="text-gray-600 hover:text-red-600 transition-colors font-medium">
            Entrenadores
          </Link>
        </div>
      </nav>
    </header>
  );
}