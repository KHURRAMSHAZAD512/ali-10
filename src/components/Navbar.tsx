"use client";
import Link from "next/link";

const Navbar = () => (
  <nav className="bg-white shadow p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold text-blue-600">🌍 GlobeTrade Hub</h1>
    <div className="space-x-6">
      <Link href="/">Home</Link>
      <Link href="/companies">Companies</Link>
      <Link href="/analytics">Analytics</Link>
      <Link href="/reports">Reports</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
    </div>
  </nav>
);

export default Navbar;
