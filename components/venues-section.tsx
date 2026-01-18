import { Button } from "@/components/ui/button"

export function VenuesSection() {
  const venues = [
    {
      title: "Auditorium XL",
      capacity: "80 personnes",
      description:
        "Idéal pour les conférences et grands séminaires. Équipement audiovisuel professionnel et acoustique optimale.",
      image: "/large-professional-auditorium-training-room-with-p.jpg",
    },
    {
      title: "Workshop Lab",
      capacity: "30 personnes",
      description:
        "Espace modulable pour ateliers interactifs et sessions collaboratives. Mobilier flexible et équipements créatifs.",
      image: "/modern-workshop-training-room-with-modular-furnitu.jpg",
    },
    {
      title: "Think Tank",
      capacity: "15 personnes",
      description: "Pour formations de cadres et coaching intensif. Ambiance raffinée et équipements haut de gamme.",
      image: "/executive-boardroom-meeting-space-modern-design.jpg",
    },
  ]

  return (
    <section id="espaces" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary font-medium text-sm tracking-wide rounded-full mb-6">
            Nos Espaces
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Trois salles adaptées à vos besoins
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {venues.map((venue, index) => (
            <div key={index} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg mb-6">
                <img
                  src={venue.image || "/placeholder.svg"}
                  alt={venue.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-3xl font-serif font-bold text-foreground mb-2">{venue.title}</h3>
                  <p className="text-sm font-medium text-primary">{venue.capacity}</p>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">{venue.description}</p>
                <Button
                  variant="outline"
                  className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  En savoir plus
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
