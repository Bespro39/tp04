"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),
  email: yup
    .string()
    .email("Email invalide")
    .required("Email obligatoire"),
  telephone: yup
    .string()
    .required("Numéro de téléphone obligatoire")
    .length(8, "Le numéro de téléphone doit contenir exactement 8 chiffres"),
  message: yup
    .string()
    .required("Message est obligatoire")
    .max(30, "Le message ne doit pas dépasser 30 caractères"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire de contact :", data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl shadow-md p-6 space-y-4 font-body"
    >
      <div>
        <label className="block mb-1 font-medium text-gray-700">Nom</label>
        <input
          type="text"
          {...register("name")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Votre nom"
        />
        {errors.name && (
          <p className="text-secondary text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="votre@email.com"
        />
        {errors.email && (
          <p className="text-secondary text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">
          Téléphone
        </label>
        <input
          type="text"
          {...register("telephone")}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="12345678"
        />
        {errors.telephone && (
          <p className="text-secondary text-sm mt-1">
            {errors.telephone.message}
          </p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium text-gray-700">
          Message
        </label>
        <textarea
          {...register("message")}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Votre message (30 caractères max)"
        />
        {errors.message && (
          <p className="text-secondary text-sm mt-1">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="font-menu bg-primary text-white px-6 py-3 rounded-full transition-colors duration-300 hover:bg-secondary"
      >
        Envoyer
      </button>

      {isSubmitSuccessful && (
        <p className="text-primary font-medium">
          Votre message a bien été envoyé !
        </p>
      )}
    </form>
  );
}
