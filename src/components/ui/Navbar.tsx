"use client";

import { Button } from "@/components/ui/Button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/Sheet";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary">
          MonApp
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`${pathname === link.href ? "text-primary font-semibold" : "text-muted-foreground"} hover:text-primary transition`}>
              {link.name}
            </Link>
          ))}

          <ThemeToggle />

          <Link href="/signup">
            <Button>Créer un compte</Button>
          </Link>
        </div>

        {/* Mobile nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-6 pt-10 bg-background text-foreground">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`${pathname === link.href ? "text-primary font-semibold" : "text-muted-foreground"} hover:text-primary transition text-lg`}>
                {link.name}
              </Link>
            ))}

            <ThemeToggle />

            <Link href="/signup">
              <Button className="w-full">S’inscrire</Button>
            </Link>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
