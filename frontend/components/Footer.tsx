import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 py-8 text-sm text-gray-500">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6">
        <p>&copy; Storepulse. Built for small sellers everywhere.</p>
        <div className="flex gap-5">
          <Link href="/pricing" className="hover:text-gray-900">Pricing</Link>
          <Link href="/seo-checker" className="hover:text-gray-900">SEO checker</Link>
          <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
          <Link href="/terms" className="hover:text-gray-900">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
