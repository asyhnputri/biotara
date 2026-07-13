import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <Image
            src="/images/logo/logo.png"
            alt="BIOTARA Logo"
            width={42}
            height={42}
            priority
          />

          <span className="text-2xl font-bold text-green-700">
            BIOTARA
          </span>
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700">

          <a href="#about" className="hover:text-green-600 transition">
            About
          </a>

          <a href="#technology" className="hover:text-green-600 transition">
            Technology
          </a>

          <a href="#features" className="hover:text-green-600 transition">
            Features
          </a>

          <a href="#impact" className="hover:text-green-600 transition">
            Impact
          </a>

          <a href="#kontak" className="hover:text-green-600 transition">
            Contact
          </a>

        </div>

        <Button className="bg-green-700 hover:bg-green-800 rounded-full">
          Get Started
        </Button>

      </div>
    </nav>
  );
}