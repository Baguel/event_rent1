import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary"
    >
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Elegant text */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary font-medium text-sm tracking-wide rounded-full">
                Espaces de Formation Premium
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight text-balance">
                Formez avec
                <br />
                <span className="text-primary">excellence</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Des salles de formation conçues pour inspirer. Équipements premium, design raffiné et services complets
              pour vos sessions professionnelles.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 group rounded-full"
              >
                Découvrir nos espaces
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 rounded-full bg-transparent">
                Nous contacter
              </Button>
            </div>
          </div>

          {/* Right: Clean image grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/modern-professional-training-room-with-tables-and-.jpg"
                    alt="Salle de formation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/modern-workshop-training-room-with-modular-furnitu.jpg"
                    alt="Workshop"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/large-professional-auditorium-training-room-with-p.jpg"
                    alt="Auditorium"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/executive-boardroom-meeting-space-modern-design.jpg"
                    alt="Executive"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
