import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  auth: {
    user?: any;
  };
  canRegister?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ auth }) => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rooms & Suites", href: "/rooms" },
    { name: "Culinary Delights", href: "/culinary" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md dark:border-neutral-800 dark:bg-zinc-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          HMS Luxury
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-neutral-700 transition hover:text-black dark:text-neutral-300 dark:hover:text-white"
            >
              {link.name}
            </Link>
          ))}

          {/* Book Now CTA */}
          <Link
            href="/book"
            className="rounded-md bg-black px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Book Now
          </Link>

          {/* Auth Section */}
          {auth.user ? (
            <Link
              href="/dashboard"
              className="text-sm font-medium text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white"
            >
              Dashboard
            </Link>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-sm font-medium text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white"
              >
                Log in
              </Link>
                <Link
                  href="/register"
                  className="rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-600 dark:hover:bg-neutral-800"
                >
                  Register
                </Link>
            </div>
          )}
        </nav> 
        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-neutral-700 dark:text-neutral-200"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-neutral-200 bg-white px-6 py-4 dark:border-neutral-800 dark:bg-[#0a0a0a] lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/book"
              className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
            >
              Book Now
            </Link>

            {auth.user ? (
              <Link href="/dashboard">Dashboard</Link>
            ) : (
              <>
                <Link href="/login">Log in</Link>
                {canRegister && <Link href="/register">Register</Link>}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;