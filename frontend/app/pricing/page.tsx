import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = { title: "Pricing | Storepulse" };

const plans = [
  { name: "Free", price: "$0", note: "Always free", cta: "Try the demo", href: "/demo",
    items: ["Upload one order export", "Money-left-on-the-table report", "Free listing SEO checker"] },
  { name: "Founding member", price: "Founding price", note: "Locked in for early members", cta: "Join the waitlist", href: "/#top-form", featured: true,
    items: ["Everything in Free", "Weekly action plan", "Direct store connections (coming soon)", "A say in what we build next"] },
];

export default function Pricing() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold">Simple pricing for small sellers</h1>
      <p className="mt-3 max-w-2xl text-gray-600">Start free. Join the waitlist to lock in a founding price.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-2xl border p-8 ${p.featured ? "border-emerald-600 shadow-lg" : "border-gray-200"}`}>
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="mt-2 text-3xl font-bold">{p.price}</p>
            <p className="text-sm text-gray-500">{p.note}</p>
            <ul className="mt-6 space-y-3">
              {p.items.map((i) => (
                <li key={i} className="flex gap-2 text-gray-700"><Check className="h-5 w-5 shrink-0 text-emerald-600" />{i}</li>
              ))}
            </ul>
            <Link href={p.href} className="mt-8 block rounded-lg bg-emerald-600 py-3 text-center font-medium text-white hover:bg-emerald-700">{p.cta}</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
