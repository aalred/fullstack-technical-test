import { Link } from "react-router";

interface HomeCardProps {
  to: string;
  imgSrc: string;
  imgAlt: string;
  buttonText: string;
  buttonColorClass: string;
  moduleText: string;
}

export default function HomeCard({
  to,
  imgSrc,
  imgAlt,
  buttonText,
  buttonColorClass,
  moduleText,
}: HomeCardProps) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center p-8 text-center bg-white border-2 border-gray-200 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out"
    >
      <img className="object-contain w-48 h-48 mb-6" src={imgSrc} alt={imgAlt} />
      <span className={`px-6 py-3 text-lg font-semibold text-white rounded-lg transition-colors ${buttonColorClass}`}>
        {buttonText}
      </span>
      <p className="mt-4 text-sm font-medium text-gray-500">{moduleText}</p>
    </Link>
  );
}
