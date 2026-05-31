import { MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";

export function Contact() {
  const items = [
    { Icon: MapPin, label: "Localização", value: "Bairro das Mahotas, próximo às Bombas Puma — Maputo" },
    { Icon: Phone, label: "Telefone / WhatsApp", value: "+258 84 452 5894", href: "tel:+258844525894" },
    { Icon: Mail, label: "Email", value: "restauranteannet@gmail.com", href: "mailto:restauranteannet@gmail.com" },
  ];
  return (
    <section id="contactos" className="relative py-28 md:py-36 bg-card/40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          eyebrow="Contactos"
          title="Encomende em toda Maputo"
          description="Estamos no Bairro das Mahotas, próximo às Bombas Puma. Entregamos em toda a cidade."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-10 mb-14">
          {items.map(({ Icon, label, value, href }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-border/60 p-8 hover:border-gold/60 transition-colors text-center"
            >
              <Icon className="mx-auto text-gold mb-4" size={28} strokeWidth={1.2} />
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
              {href ? (
                <a href={href} className="block mt-3 font-display text-xl text-cream hover:text-gold transition-colors">
                  {value}
                </a>
              ) : (
                <div className="mt-3 font-display text-xl text-cream">{value}</div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden border border-border/60"
        >
          <iframe
            title="Mapa Annet Restaurante — Mahotas, Maputo"
            src="https://www.google.com/maps?q=Mahotas%20Puma%20Maputo&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale contrast-110 opacity-90 hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>
    </section>
  );
}