export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-4 text-center">
      <p>
        &copy; {new Date().getFullYear()} PokeApp. Todos los derechos
        reservados.
      </p>
    </footer>
  );
}
