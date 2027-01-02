import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 bg-gray-200">
      <Link href="/" className="font-bold">ScopeGuard AI</Link>
      <div className="flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/analyzer">Analyzer</Link>
        <Link href="/about" >About</Link>
        <Link href="/login">Login</Link>
        <div className="w-8 h-8 rounded-full bg-gray-400" title="Profile" />
      </div>
    </nav>
  );
}