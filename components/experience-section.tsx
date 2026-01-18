export function ExperienceSection() {
  return (
    <section className="py-32 bg-accent/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[3/4] border-4 border-primary overflow-hidden order-2 lg:order-1">
            <img
              src="/professional-training-session-with-instructor-and-.jpg"
              alt="Formation professionnelle"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-secondary p-8">
              <p className="text-2xl font-bold text-secondary-foreground">"Une expérience de formation incomparable"</p>
            </div>
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="inline-block px-4 py-2 bg-primary text-primary-foreground font-bold text-sm tracking-wider mb-6">
                DEPUIS 2008
              </div>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground mb-6 text-balance">
                L'excellence
                <br />
                <span className="text-secondary">au service</span>
                <br />
                de la formation
              </h2>
              <p className="text-lg leading-relaxed text-foreground/70 font-mono">
                Nous réinventons l'expérience de formation en créant des espaces qui inspirent, stimulent et
                transforment. Chaque détail compte.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-secondary p-6 border-4 border-primary">
                <div className="text-5xl font-bold text-secondary-foreground mb-2">15+</div>
                <div className="text-sm font-bold tracking-wider uppercase text-secondary-foreground/80">
                  Ans d'expertise
                </div>
              </div>
              <div className="bg-accent p-6 border-4 border-primary">
                <div className="text-5xl font-bold text-accent-foreground mb-2">2.5K+</div>
                <div className="text-sm font-bold tracking-wider uppercase text-accent-foreground/80">Formations</div>
              </div>
              <div className="bg-primary p-6 border-4 border-secondary">
                <div className="text-5xl font-bold text-primary-foreground mb-2">95%</div>
                <div className="text-sm font-bold tracking-wider uppercase text-primary-foreground/80">
                  Satisfaction
                </div>
              </div>
              <div className="bg-primary p-6 border-4 border-accent">
                <div className="text-5xl font-bold text-primary-foreground mb-2">100%</div>
                <div className="text-sm font-bold tracking-wider uppercase text-primary-foreground/80">Équipé</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
