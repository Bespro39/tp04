import AnnonceForm from "@/components/AnnonceForm";

export const metadata = {
  title: "Publier une annonce | Site d'annonces BALLOUCHI",
};

export default function PublierPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="font-titre text-3xl text-center text-secondary mb-8">
        Publier une annonce
      </h2>
      <AnnonceForm />
    </section>
  );
}
