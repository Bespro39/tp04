import { notFound } from "next/navigation";
import annonces from "@/data/annonces";
import DetailsAnnonceCard from "@/components/DetailsAnnonceCard";

export function generateStaticParams() {
  return annonces.map((annonce) => ({ id: String(annonce.id) }));
}

export default function AnnonceDetailsPage({ params }) {
  const annonce = annonces.find((a) => String(a.id) === params.id);

  if (!annonce) {
    notFound();
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <DetailsAnnonceCard annonce={annonce} />
    </section>
  );
}
