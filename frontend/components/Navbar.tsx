import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-lg font-bold text-emerald-700">Storepulse</Link>
        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/demo" className="hover:text-emerald-700">Demo</Link>
          <Link href="/seo-checker" className="hover:text-emerald-700">SEO checker</Link>
          <Link href="/pricing" className="hover:text-emerald-700">Pricing</Link>
          <Link href="/#top-form" className="rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">Join waitlist</Link>
        </div>
      </nav>
    </header>
  );
}
