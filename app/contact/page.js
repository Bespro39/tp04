import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Site d'annonces BALLOUCHI",
};

export default function ContactPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="font-titre text-3xl text-center text-secondary mb-8">
        Contactez-nous
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ContactForm />

        <div className="bg-white rounded-xl shadow-md p-6 font-body space-y-4">
          <div className="relative h-48 w-full rounded-lg overflow-hidden">
            <Image
              src="https://picsum.photos/id/1005/600/400"
              alt="Nos bureaux"
              fill
              className="object-cover"
            />
          </div>
          <p>
            <span className="font-semibold text-primary">Adresse :</span> 12
            Avenue Habib Bourguiba, Tunis, Tunisie
          </p>
          <p>
            <span className="font-semibold text-primary">Téléphone :</span>{" "}
            +216 71 000 000
          </p>
          <p>
            <span className="font-semibold text-primary">Email :</span>{" "}
            contact@ballouchi-annonces.tn
          </p>
        </div>
      </div>
    </section>
  );
}
