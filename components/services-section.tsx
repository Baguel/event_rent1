import { Wifi, Monitor, Coffee, Presentation, Zap, Headphones } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Zap,
      title: "Équipement Premium",
      description:
        "Vidéoprojecteurs 4K, écrans tactiles, système son professionnel et visioconférence haute définition.",
    },
    {
      icon: Wifi,
      title: "Connectivité",
      description: "Fibre dédiée 1Gb/s, WiFi 6 performant, prises multiples et ports USB-C sur chaque place.",
    },
    {
      icon: Coffee,
      title: "Restauration",
      description: "Service traiteur, bar à café premium, collations healthy et espace détente confortable.",
    },
    {
      icon: Headphones,
      title: "Support Dédié",
      description: "Technicien sur place, assistance technique, matériel de secours et hotline disponible.",
    },
    {
      icon: Presentation,
      title: "Outils Collaboratifs",
      description: "Tableaux interactifs, paperboards, matériel de brainstorming et fournitures complètes.",
    },
    {
      icon: Monitor,
      title: "Captation Vidéo",
      description: "Enregistrement professionnel, streaming en direct, montage et replay accessible en ligne.",
    },
  ]

  return (
    <section id="services" className="py-32 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-2xl">
          <div className="inline-block px-4 py-2 bg-background text-primary font-medium text-sm tracking-wide rounded-full mb-6">
            Services Inclus
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Tout est inclus dans votre réservation
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="p-8 bg-background rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-6">
                  <Icon className="text-primary" size={24} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
