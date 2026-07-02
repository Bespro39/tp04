import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <section className="relative">
      <div className="relative h-[480px] w-full overflow-hidden">
        <Image
          src="https://picsum.photos/id/1050/1600/900"
          alt="Bannière du site d'annonces"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h2 className="font-titre text-4xl sm:text-5xl text-white mb-4">
            Trouvez l&apos;annonce idéale près de chez vous
          </h2>
          <p className="font-body text-white/90 max-w-xl mb-8">
            Achetez, vendez et publiez vos annonces en Tunisie en toute
            simplicité.
          </p>
          <div className="flex gap-4">
            <Link
              href="/annonces"
              className="font-menu bg-primary text-white px-6 py-3 rounded-full transition-colors duration-300 hover:bg-secondary"
            >
              Annonces
            </Link>
            <Link
              href="/publier"
              className="font-menu bg-secondary text-white px-6 py-3 rounded-full transition-colors duration-300 hover:bg-primary"
            >
              Publier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
