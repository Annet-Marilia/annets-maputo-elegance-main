import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import interior from "@/assets/interior.jpg";
import drink from "@/assets/drink.jpg";
import chef from "@/assets/chef.jpg";
import guests from "@/assets/guests.jpg";
import dessert from "@/assets/dessert.jpg";

const images = [
  { src: dish1, alt: "Chamuças douradas e estaladiças", span: "md:row-span-2" },
  { src: interior, alt: "Variedade de salgados e doces", span: "" },
  { src: drink, alt: "Coca-Cola e Fanta geladas", span: "" },
  { src: chef, alt: "Bolo de chocolate por encomenda", span: "md:row-span-2" },
  { src: guests, alt: "Donuts glaceados variados", span: "md:col-span-2" },
  { src: dish2, alt: "Pastéis artesanais", span: "" },
  { src: dessert, alt: "Brigadeiros e cupcakes", span: "" },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-28 md:py-36 bg-card/40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle eyebrow="Galeria" title="Momentos no Annet" />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[220px] gap-3">
          {images.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-cream text-sm font-display italic">{img.alt}</span>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}