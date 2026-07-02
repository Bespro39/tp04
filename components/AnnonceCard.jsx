import Image from "next/image";
import Link from "next/link";

export default function AnnonceCard({ annonce }) {
  return (
    <Link
      href={`/annonces/${annonce.id}`}
      className="block bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 w-full">
        <Image
          src={annonce.image}
          alt={annonce.nom}
          fill
          className="object-cover"
        />
        <span className="absolute top-2 left-2 bg-secondary text-white text-xs font-menu px-2 py-1 rounded-full">
          {annonce.categorie}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-titre text-lg text-gray-800 mb-1">
          {annonce.nom}
        </h3>
        <p className="font-body text-primary font-semibold">
          {annonce.prix} DT
        </p>
      </div>
    </Link>
  );
}
