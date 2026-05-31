import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export function Hours() {
  const schedule = [
    { day: "Segunda – Sexta", open: "08:00", close: "22:00" },
    { day: "Sábado & Domingo", open: "10:00", close: "23:00" },
  ];
  return (
    <section id="horario" className="relative py-28 md:py-36">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Clock className="mx-auto text-gold mb-6" size={32} strokeWidth={1.2} />
        <h2 className="font-display text-4xl md:text-5xl text-cream">
          Horário de <span className="italic text-gradient-gold font-light">Funcionamento</span>
        </h2>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {schedule.map((s, i) => (
            <motion.div
              key={s.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-border/60 p-10 bg-card/40 hover:border-gold/60 transition-colors"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-gold">{s.day}</div>
              <div className="mt-6 font-display text-3xl text-cream">
                {s.open} <span className="text-muted-foreground text-xl">—</span> {s.close}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}