import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-y-2 p-4 bg-gray-200">
      <Link href="/" className="font-bold">ScopeGuard AI</Link>
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/analyzer">Analyzer</Link>
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
        <div className="w-8 h-8 rounded-full bg-gray-400 shrink-0" title="Profile" />
      </div>
    </nav>
  );
}