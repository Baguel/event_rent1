"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-primary backdrop-blur-md border-b-2 border-secondary">
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="text-3xl font-bold tracking-tighter text-primary-foreground">
            FORMA<span className="text-secondary">PRO</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#accueil"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Accueil
            </a>
            <a
              href="#espaces"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Salles
            </a>
            <a
              href="#services"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Contact
            </a>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold px-6">
              RÉSERVER
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-6 pb-2 flex flex-col gap-4">
            <a
              href="#accueil"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Accueil
            </a>
            <a
              href="#espaces"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Salles
            </a>
            <a
              href="#services"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm font-bold tracking-wider uppercase text-primary-foreground hover:text-secondary transition-colors"
            >
              Contact
            </a>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold w-full">
              RÉSERVER
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
