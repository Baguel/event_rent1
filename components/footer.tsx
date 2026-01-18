export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Élégance</h3>
            <p className="text-sm opacity-80 leading-relaxed">L'excellence au service de vos événements depuis 2004</p>
          </div>

          <div>
            <h4 className="font-mono text-sm mb-4 opacity-60">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#accueil" className="opacity-80 hover:opacity-100 transition-opacity">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#espaces" className="opacity-80 hover:opacity-100 transition-opacity">
                  Nos Espaces
                </a>
              </li>
              <li>
                <a href="#services" className="opacity-80 hover:opacity-100 transition-opacity">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-sm mb-4 opacity-60">Événements</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-80">Mariages</li>
              <li className="opacity-80">Événements Corporate</li>
              <li className="opacity-80">Galas & Soirées</li>
              <li className="opacity-80">Anniversaires</li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-sm mb-4 opacity-60">Horaires</h4>
            <p className="text-sm opacity-80 leading-relaxed">
              Lundi - Vendredi
              <br />
              9h00 - 19h00
              <br />
              <br />
              Samedi sur rendez-vous
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm font-mono opacity-60">© 2026 Élégance Événements. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
