import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between px-4 gap-2 font-body">
        <p>BALLOUCHI &copy; 2025</p>
        <Link
          href="/contact"
          className="transition-colors duration-300 hover:text-primary"
        >
          Contactez-nous
        </Link>
      </div>
    </footer>
  );
}
