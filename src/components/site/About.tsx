import { motion } from "framer-motion";
import interior from "@/assets/interior.jpg";

export function About() {
  return (
    <section id="sobre" className="relative py-28 md:py-36 bg-noise">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t border-l border-gold/60 hidden md:block" />
          <img
            src={interior}
            alt="Interior elegante do Annet Restaurante"
            width={1200}
            height={900}
            loading="lazy"
            className="relative w-full aspect-[4/5] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b border-r border-gold/60 hidden md:block" />
        </motion.div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.35em]">Sobre Nós</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-cream leading-tight">
            Salgados & doces <span className="italic text-gradient-gold font-light">feitos com amor</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed font-light">
            O Annet Restaurante é um serviço de encomendas baseado no Bairro
            das Mahotas, em Maputo (próximo às bombas Puma). Especializamo-nos
            em salgados, doces, bolos, X-Burger, cachorros e bebidas frescas —
            preparados na hora e entregues em toda a cidade de Maputo.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
            {[
              { n: "100%", l: "Feito na hora" },
              { n: "Maputo", l: "Entregas na cidade" },
              { n: "WhatsApp", l: "Encomenda fácil" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl text-gradient-gold">{s.n}</div>
                <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}