import AnnonceList from "@/components/AnnonceList";

export const metadata = {
  title: "Annonces | Site d'annonces BALLOUCHI",
};

export default function AnnoncesPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="font-titre text-3xl text-center text-secondary mb-8">
        Toutes les annonces
      </h2>
      <AnnonceList />
    </section>
  );
}
