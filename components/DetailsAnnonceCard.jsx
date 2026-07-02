"use client";

import Image from "next/image";

export default function DetailsAnnonceCard({ annonce }) {
  const handleCommander = () => {
    alert("Commande confirmée");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      <div className="relative h-80 w-full">
        <Image
          src={annonce.image}
          alt={annonce.nom}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <span className="inline-block bg-secondary text-white text-xs font-menu px-3 py-1 rounded-full mb-3">
          {annonce.categorie}
        </span>
        <h2 className="font-titre text-3xl text-gray-800 mb-2">
          {annonce.nom}
        </h2>
        <p className="font-body text-gray-600 mb-4">{annonce.description}</p>
        <p className="font-body text-2xl text-primary font-semibold mb-6">
          {annonce.prix} DT
        </p>
        <button
          type="button"
          onClick={handleCommander}
          className="font-menu bg-primary text-white px-6 py-3 rounded-full transition-colors duration-300 hover:bg-secondary"
        >
          Commander
        </button>
      </div>
    </div>
  );
}
