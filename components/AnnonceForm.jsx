"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),
  image: yup.string().required("L'image est obligatoire"),
  prix: yup
    .string()
    .required("Numéro de téléphone obligatoire")
    .length(8, "Le prix doit contenir exactement 8 chiffres"),
  description: yup
    .string()
    .required("Message est obligatoire")
    .max(30, "La description ne doit pas dépasser 30 caractères"),
  categorie: yup.string().required("La catégorie est obligatoire"),
});

export default function AnnonceForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Nouvelle annonce :", data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl shadow-md p-6 space-y-4 font-body max-w-2xl mx-auto"
    >
      <div>
        <label className="block mb-1 font-medium text-gray-700">Nom</label>
        <input
          type="text"
          {...register("nom")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Nom de l'annonce"
        />
        {errors.nom && (
          <p className="text-secondary text-sm mt-1">{errors.nom.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">
          Image (URL)
        </label>
        <input
          type="text"
          {...register("image")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="https://..."
        />
        {errors.image && (
          <p className="text-secondary text-sm mt-1">
            {errors.image.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">Prix</label>
        <input
          type="text"
          {...register("prix")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="12345678"
        />
        {errors.prix && (
          <p className="text-secondary text-sm mt-1">{errors.prix.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">
          Catégorie
        </label>
        <input
          type="text"
          {...register("categorie")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Ex : Immobilier, Véhicules..."
        />
        {errors.categorie && (
          <p className="text-secondary text-sm mt-1">
            {errors.categorie.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">
          Description
        </label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Description (30 caractères max)"
        />
        {errors.description && (
          <p className="text-secondary text-sm mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="font-menu bg-secondary text-white px-6 py-3 rounded-full transition-colors duration-300 hover:bg-primary"
      >
        Publier
      </button>

      {isSubmitSuccessful && (
        <p className="text-primary font-medium">
          Votre annonce a bien été enregistrée !
        </p>
      )}
    </form>
  );
}
