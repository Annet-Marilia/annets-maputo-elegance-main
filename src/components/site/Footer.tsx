import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 mb-14">
        <div className="md:col-span-2">
          <div className="font-display text-3xl text-gradient-gold">Annet Restaurante</div>
          <p className="mt-4 text-muted-foreground max-w-sm leading-relaxed">
            Salgados, doces, bolos, X-Burger e bebidas — feitos no Bairro das
            Mahotas e entregues em toda a cidade de Maputo.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Rede social"
                className="w-10 h-10 border border-border/60 flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Navegar</div>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li><a href="#sobre" className="hover:text-gold">Sobre</a></li>
            <li><a href="#menu" className="hover:text-gold">Menu</a></li>
            <li><a href="#galeria" className="hover:text-gold">Galeria</a></li>
            <li><a href="#encomendas" className="hover:text-gold">Encomendas</a></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Contacto</div>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>Bairro das Mahotas (Bombas Puma), Maputo</li>
            <li>+258 84 452 5894</li>
            <li>restauranteannet@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Annet Restaurante. Todos os direitos reservados.</div>
        <div>Maputo · Moçambique</div>
      </div>
    </footer>
  );
}