import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";

type Item = { name: string; price: string; note?: string };
type Category = { title: string; items: Item[] };

const categories: Category[] = [
  {
    title: "Salgados",
    items: [
      { name: "Chamuças de Carne", price: "25" },
      { name: "Chamuças de Frango", price: "25" },
      { name: "Chamuças de Vegetais", price: "20" },
      { name: "Rissóis de Camarão", price: "30" },
      { name: "Rissóis de Frango", price: "25" },
      { name: "Pastéis & Empadas", price: "30" },
    ],
  },
  {
    title: "Doces & Bolos",
    items: [
      { name: "Bolo de Aniversário", price: "1.500", note: "desde" },
      { name: "Bolo de Chocolate (fatia)", price: "150" },
      { name: "Cupcakes Variados", price: "80" },
      { name: "Donuts Glaceados", price: "100" },
      { name: "Brigadeiros (cx. 12)", price: "350" },
      { name: "Tortas Doces por Encomenda", price: "—" },
    ],
  },
  {
    title: "Snacks & Fast Food",
    items: [
      { name: "X-Burger Annet", price: "350" },
      { name: "X-Burger Duplo", price: "500" },
      { name: "Cachorro Quente", price: "250" },
      { name: "Cachorro Especial", price: "350" },
      { name: "Sandes Mistas", price: "200" },
    ],
  },
  {
    title: "Refrigerantes & Bebidas",
    items: [
      { name: "Coca-Cola", price: "80" },
      { name: "Fanta Laranja", price: "80" },
      { name: "Fanta Uva", price: "80" },
      { name: "Fanta Maçã", price: "80" },
      { name: "Sprite", price: "80" },
      { name: "Sumol / Sumos Locais", price: "90" },
      { name: "Água Mineral", price: "50" },
    ],
  },
];

export function MenuSection() {
  return (
    <section id="menu" className="relative py-28 md:py-36 bg-card/40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          eyebrow="Carta"
          title="O nosso Menu"
          description="Preços em Meticais (MZN) por unidade. Salgados, doces e bolos pequenos são vendidos a partir de 1 dúzia (12 unidades). Encomendas via WhatsApp — entregamos em toda a cidade de Maputo."
        />

        <div className="mt-20 grid md:grid-cols-2 gap-x-16 gap-y-16">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (idx % 2) * 0.1 }}
            >
              <h3 className="font-display text-3xl text-gold flex items-baseline gap-4">
                {cat.title}
                <span className="flex-1 h-px bg-border" />
              </h3>
              <ul className="mt-6 space-y-5">
                {cat.items.map((it) => (
                  <li key={it.name} className="flex items-baseline gap-4 group">
                    <span className="text-cream font-medium">{it.name}</span>
                    <span className="flex-1 border-b border-dashed border-border/60 translate-y-[-4px]" />
                    <span className="text-gold whitespace-nowrap font-display text-lg">
                      {it.note && <span className="text-muted-foreground text-xs mr-1">{it.note}</span>}
                      {it.price} <span className="text-xs text-muted-foreground">MZN</span>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}