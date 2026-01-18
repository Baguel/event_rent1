"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              Réservez votre
              <br />
              <span className="font-semibold text-accent">salle de formation</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-8">
              Notre équipe est à votre disposition pour vous conseiller et organiser votre prochaine session de
              formation. Contactez-nous pour une visite ou un devis personnalisé.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-sm text-muted-foreground mb-1">Téléphone</div>
                  <div className="text-lg">+33 1 45 67 89 00</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-sm text-muted-foreground mb-1">Email</div>
                  <div className="text-lg">contact@formapro.fr</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-sm text-muted-foreground mb-1">Adresse</div>
                  <div className="text-lg">
                    42 Avenue des Entrepreneurs
                    <br />
                    92400 Courbevoie
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted p-8 md:p-10 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6">Demande de réservation</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="Votre téléphone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <Input
                  type="date"
                  placeholder="Date souhaitée"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="bg-background"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Détails de votre formation (nombre de participants, durée, besoins spécifiques...)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background min-h-32"
                />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Envoyer ma demande
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
