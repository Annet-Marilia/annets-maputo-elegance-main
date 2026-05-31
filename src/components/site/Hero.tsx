import { motion } from "framer-motion";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Salgados e doces artesanais do Annet Restaurante"
          width={1920}
          height={1280}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.35em]">
              Mahotas · Maputo · Entregas em toda a cidade
            </span>
          </div>

          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-cream">
            Annet
            <span className="block text-gradient-gold italic font-light">Restaurante</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light">
            Salgados, doces, bolos e snacks artesanais entregues em sua casa
            ou local de trabalho — em toda a cidade de Maputo.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 bg-gold text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.2em] font-medium hover:bg-gold-soft transition-all"
            >
              <UtensilsCrossed size={16} />
              Ver Menu
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#encomendas"
              className="inline-flex items-center gap-3 border border-gold/50 text-gold px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-gold/10 transition-all"
            >
              Encomendar Agora
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        Desça para descobrir
      </motion.div>
    </section>
  );
}