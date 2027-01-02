import Link from "next/link";

export default function Hero() {
  return (
    <section className="p-8 bg-gray-100">
      <h1 className="text-3xl font-bold">Catch Scope Creep Early</h1>
      <p className="mt-2 text-gray-700">Simple frontend skeleton for ScopeGuard AI.</p>
      <Link href="/analyzer" className="inline-block mt-4 px-4 py-2 bg-black text-white">
        Open Analyzer
      </Link>
    </section>
  );
}