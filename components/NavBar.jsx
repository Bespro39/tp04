import Link from "next/link";
import Image from "next/image";

const liens = [
  { href: "/", label: "Accueil" },
  { href: "/annonces", label: "Annonces" },
  { href: "/publier", label: "Publier" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo BALLOUCHI" width={40} height={40} />
          <span className="font-titre text-xl text-primary hidden sm:inline">
            BALLOUCHI
          </span>
        </Link>

        {/* Menu */}
        <ul className="flex items-center gap-6 font-menu font-medium text-gray-700">
          {liens.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                className="transition-colors duration-300 hover:text-primary hover:underline underline-offset-4 decoration-secondary"
              >
                {lien.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bouton de connexion (non fonctionnel) */}
        <button
          type="button"
          className="font-menu bg-secondary text-white px-4 py-2 rounded-full transition-colors duration-300 hover:bg-primary"
        >
          Connexion
        </button>
      </div>
    </nav>
  );
}
