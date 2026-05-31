import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { X, Menu, UtensilsCrossed, ArrowRight, Clock, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import { z } from "zod";
import { toast, Toaster } from "sonner";
const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#menu", label: "Menu" },
  { href: "#horario", label: "Horário" },
  { href: "#galeria", label: "Galeria" },
  { href: "#encomendas", label: "Encomendas" },
  { href: "#contactos", label: "Contactos" }
];
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxs(
    motion.header,
    {
      initial: { y: -20, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.6 },
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60 py-3" : "bg-transparent py-6"}`,
      children: [
        /* @__PURE__ */ jsxs("nav", { className: "max-w-7xl mx-auto px-6 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("a", { href: "#top", className: "flex items-center gap-2 group", children: [
            /* @__PURE__ */ jsx("span", { className: "font-display text-2xl text-gradient-gold tracking-wide", children: "Annet" }),
            /* @__PURE__ */ jsx("span", { className: "hidden sm:inline text-xs uppercase tracking-[0.3em] text-muted-foreground border-l border-border/60 pl-2", children: "Restaurante" })
          ] }),
          /* @__PURE__ */ jsx("ul", { className: "hidden lg:flex items-center gap-9", children: links.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              href: l.href,
              className: "text-sm uppercase tracking-[0.18em] text-muted-foreground hover:text-gold transition-colors",
              children: l.label
            }
          ) }, l.href)) }),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#encomendas",
              className: "hidden lg:inline-flex items-center gap-2 px-5 py-2.5 border border-gold/60 text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-primary-foreground transition-all",
              children: "Encomendar"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Menu",
              onClick: () => setOpen(!open),
              className: "lg:hidden text-foreground p-2",
              children: open ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsx("div", { className: "lg:hidden bg-background/95 backdrop-blur-md border-t border-border/60 mt-3", children: /* @__PURE__ */ jsx("ul", { className: "flex flex-col px-6 py-6 gap-4", children: links.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            onClick: () => setOpen(false),
            href: l.href,
            className: "block text-sm uppercase tracking-[0.18em] text-muted-foreground hover:text-gold",
            children: l.label
          }
        ) }, l.href)) }) })
      ]
    }
  );
}
const hero = "/assets/hero-CBatlB17.jpg";
function Hero() {
  return /* @__PURE__ */ jsxs("section", { id: "top", className: "relative min-h-screen flex items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: hero,
          alt: "Salgados e doces artesanais do Annet Restaurante",
          width: 1920,
          height: 1280,
          className: "w-full h-full object-cover"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-6 py-32 w-full", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: "easeOut" },
        className: "max-w-2xl",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ jsx("span", { className: "h-px w-12 bg-gold" }),
            /* @__PURE__ */ jsx("span", { className: "text-gold text-xs uppercase tracking-[0.35em]", children: "Mahotas · Maputo · Entregas em toda a cidade" })
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-cream", children: [
            "Annet",
            /* @__PURE__ */ jsx("span", { className: "block text-gradient-gold italic font-light", children: "Restaurante" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light", children: "Salgados, doces, bolos e snacks artesanais entregues em sua casa ou local de trabalho — em toda a cidade de Maputo." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "#menu",
                className: "group inline-flex items-center gap-3 bg-gold text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.2em] font-medium hover:bg-gold-soft transition-all",
                children: [
                  /* @__PURE__ */ jsx(UtensilsCrossed, { size: 16 }),
                  "Ver Menu",
                  /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: "group-hover:translate-x-1 transition-transform" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "#encomendas",
                className: "inline-flex items-center gap-3 border border-gold/50 text-gold px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-gold/10 transition-all",
                children: "Encomendar Agora"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 1.4 },
        className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground",
        children: "Desça para descobrir"
      }
    )
  ] });
}
const interior = "/assets/interior-DEvDM_Gw.jpg";
function About() {
  return /* @__PURE__ */ jsx("section", { id: "sobre", className: "relative py-28 md:py-36 bg-noise", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -40 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.9 },
        className: "relative",
        children: [
          /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -left-6 w-32 h-32 border-t border-l border-gold/60 hidden md:block" }),
          /* @__PURE__ */ jsx(
            "img",
            {
              src: interior,
              alt: "Interior elegante do Annet Restaurante",
              width: 1200,
              height: 900,
              loading: "lazy",
              className: "relative w-full aspect-[4/5] object-cover"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute -bottom-6 -right-6 w-32 h-32 border-b border-r border-gold/60 hidden md:block" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-gold" }),
        /* @__PURE__ */ jsx("span", { className: "text-gold text-xs uppercase tracking-[0.35em]", children: "Sobre Nós" })
      ] }),
      /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-5xl text-cream leading-tight", children: [
        "Salgados & doces ",
        /* @__PURE__ */ jsx("span", { className: "italic text-gradient-gold font-light", children: "feitos com amor" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-6 text-muted-foreground text-lg leading-relaxed font-light", children: "O Annet Restaurante é um serviço de encomendas baseado no Bairro das Mahotas, em Maputo (próximo às bombas Puma). Especializamo-nos em salgados, doces, bolos, X-Burger, cachorros e bebidas frescas — preparados na hora e entregues em toda a cidade de Maputo." }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 grid grid-cols-3 gap-6 border-t border-border/60 pt-8", children: [
        { n: "100%", l: "Feito na hora" },
        { n: "Maputo", l: "Entregas na cidade" },
        { n: "WhatsApp", l: "Encomenda fácil" }
      ].map((s) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-display text-3xl md:text-4xl text-gradient-gold", children: s.n }),
        /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.15em] text-muted-foreground mt-2", children: s.l })
      ] }, s.l)) })
    ] })
  ] }) });
}
function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center"
}) {
  return /* @__PURE__ */ jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.7 },
      className: align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl",
      children: [
        eyebrow && /* @__PURE__ */ jsxs("div", { className: `flex items-center gap-3 mb-4 ${align === "center" ? "justify-center" : ""}`, children: [
          /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-gold" }),
          /* @__PURE__ */ jsx("span", { className: "text-gold text-xs uppercase tracking-[0.35em]", children: eyebrow }),
          /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-gold" })
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl md:text-5xl text-cream", children: title.split(" ").map(
          (w, i, arr) => i === arr.length - 1 ? /* @__PURE__ */ jsxs("span", { className: "italic text-gradient-gold font-light", children: [
            " ",
            w
          ] }, i) : /* @__PURE__ */ jsxs("span", { children: [
            i > 0 ? " " : "",
            w
          ] }, i)
        ) }),
        description && /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: description })
      ]
    }
  );
}
const categories = [
  {
    title: "Salgados",
    items: [
      { name: "Chamuças de Carne", price: "25" },
      { name: "Chamuças de Frango", price: "25" },
      { name: "Chamuças de Vegetais", price: "20" },
      { name: "Rissóis de Camarão", price: "30" },
      { name: "Rissóis de Frango", price: "25" },
      { name: "Pastéis & Empadas", price: "30" }
    ]
  },
  {
    title: "Doces & Bolos",
    items: [
      { name: "Bolo de Aniversário", price: "1.500", note: "desde" },
      { name: "Bolo de Chocolate (fatia)", price: "150" },
      { name: "Cupcakes Variados", price: "80" },
      { name: "Donuts Glaceados", price: "100" },
      { name: "Brigadeiros (cx. 12)", price: "350" },
      { name: "Tortas Doces por Encomenda", price: "—" }
    ]
  },
  {
    title: "Snacks & Fast Food",
    items: [
      { name: "X-Burger Annet", price: "350" },
      { name: "X-Burger Duplo", price: "500" },
      { name: "Cachorro Quente", price: "250" },
      { name: "Cachorro Especial", price: "350" },
      { name: "Sandes Mistas", price: "200" }
    ]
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
      { name: "Água Mineral", price: "50" }
    ]
  }
];
function MenuSection() {
  return /* @__PURE__ */ jsx("section", { id: "menu", className: "relative py-28 md:py-36 bg-card/40", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsx(
      SectionTitle,
      {
        eyebrow: "Carta",
        title: "O nosso Menu",
        description: "Preços em Meticais (MZN) por unidade. Salgados, doces e bolos pequenos são vendidos a partir de 1 dúzia (12 unidades). Encomendas via WhatsApp — entregamos em toda a cidade de Maputo."
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-20 grid md:grid-cols-2 gap-x-16 gap-y-16", children: categories.map((cat, idx) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.7, delay: idx % 2 * 0.1 },
        children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display text-3xl text-gold flex items-baseline gap-4", children: [
            cat.title,
            /* @__PURE__ */ jsx("span", { className: "flex-1 h-px bg-border" })
          ] }),
          /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-5", children: cat.items.map((it) => /* @__PURE__ */ jsxs("li", { className: "flex items-baseline gap-4 group", children: [
            /* @__PURE__ */ jsx("span", { className: "text-cream font-medium", children: it.name }),
            /* @__PURE__ */ jsx("span", { className: "flex-1 border-b border-dashed border-border/60 translate-y-[-4px]" }),
            /* @__PURE__ */ jsxs("span", { className: "text-gold whitespace-nowrap font-display text-lg", children: [
              it.note && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs mr-1", children: it.note }),
              it.price,
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "MZN" })
            ] })
          ] }, it.name)) })
        ]
      },
      cat.title
    )) })
  ] }) });
}
function Hours() {
  const schedule = [
    { day: "Segunda – Sexta", open: "08:00", close: "22:00" },
    { day: "Sábado & Domingo", open: "10:00", close: "23:00" }
  ];
  return /* @__PURE__ */ jsx("section", { id: "horario", className: "relative py-28 md:py-36", children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto px-6 text-center", children: [
    /* @__PURE__ */ jsx(Clock, { className: "mx-auto text-gold mb-6", size: 32, strokeWidth: 1.2 }),
    /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-5xl text-cream", children: [
      "Horário de ",
      /* @__PURE__ */ jsx("span", { className: "italic text-gradient-gold font-light", children: "Funcionamento" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-14 grid md:grid-cols-2 gap-6", children: schedule.map((s, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, delay: i * 0.1 },
        className: "border border-border/60 p-10 bg-card/40 hover:border-gold/60 transition-colors",
        children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-gold", children: s.day }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 font-display text-3xl text-cream", children: [
            s.open,
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xl", children: "—" }),
            " ",
            s.close
          ] })
        ]
      },
      s.day
    )) })
  ] }) });
}
const dish1 = "/assets/dish-1-B-1ZCGYY.jpg";
const dish2 = "/assets/dish-2-BFqluNXt.jpg";
const drink = "/assets/drink-BclRWI_3.jpg";
const chef = "/assets/chef-p_RnZKE1.jpg";
const guests = "/assets/guests-DOPtoPCU.jpg";
const dessert = "/assets/dessert-BnS3riR5.jpg";
const images = [
  { src: dish1, alt: "Chamuças douradas e estaladiças", span: "md:row-span-2" },
  { src: interior, alt: "Variedade de salgados e doces", span: "" },
  { src: drink, alt: "Coca-Cola e Fanta geladas", span: "" },
  { src: chef, alt: "Bolo de chocolate por encomenda", span: "md:row-span-2" },
  { src: guests, alt: "Donuts glaceados variados", span: "md:col-span-2" },
  { src: dish2, alt: "Pastéis artesanais", span: "" },
  { src: dessert, alt: "Brigadeiros e cupcakes", span: "" }
];
function Gallery() {
  return /* @__PURE__ */ jsx("section", { id: "galeria", className: "relative py-28 md:py-36 bg-card/40", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsx(SectionTitle, { eyebrow: "Galeria", title: "Momentos no Annet" }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[220px] gap-3", children: images.map((img, i) => /* @__PURE__ */ jsxs(
      motion.figure,
      {
        initial: { opacity: 0, scale: 0.96 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.6, delay: i * 0.06 },
        className: `relative overflow-hidden group ${img.span}`,
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: img.src,
              alt: img.alt,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4", children: /* @__PURE__ */ jsx("span", { className: "text-cream text-sm font-display italic", children: img.alt }) })
        ]
      },
      i
    )) })
  ] }) });
}
const WHATSAPP_NUMBER = "258844525894";
const schema = z.object({
  name: z.string().trim().min(2, "Nome muito curto").max(80),
  phone: z.string().trim().min(7, "Telefone inválido").max(20).regex(/^[+\d\s-]+$/, "Telefone inválido"),
  product: z.string().trim().min(2, "Indique o produto").max(200),
  quantity: z.string().trim().min(1, "Quantidade obrigatória").max(20),
  address: z.string().trim().min(4, "Endereço obrigatório").max(200),
  notes: z.string().trim().max(300).optional()
});
function Reservations() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    product: "",
    quantity: "1",
    address: "",
    notes: ""
  });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handle = (e) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Verifique os dados");
      return;
    }
    const { name, phone, product, quantity, address, notes } = res.data;
    const msg = encodeURIComponent(
      `Olá Annet Restaurante! Gostaria de fazer uma encomenda.

Nome: ${name}
Telefone: ${phone}
Produto: ${product}
Quantidade: ${quantity}
Endereço de entrega: ${address}` + (notes ? `
Observações: ${notes}` : "")
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
    toast.success("A abrir WhatsApp para concluir a encomenda...");
  };
  const input = "w-full bg-transparent border border-border/60 px-4 py-3 text-cream placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors";
  return /* @__PURE__ */ jsx("section", { id: "encomendas", className: "relative py-28 md:py-36", children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto px-6", children: [
    /* @__PURE__ */ jsx(
      SectionTitle,
      {
        eyebrow: "Encomendas",
        title: "Faça a sua Encomenda",
        description: "Preencha o pedido e confirmamos a entrega via WhatsApp em minutos. Entregamos em toda a cidade de Maputo."
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.form,
      {
        onSubmit: handle,
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        className: "mt-14 grid md:grid-cols-2 gap-5 border border-border/60 p-8 md:p-12 bg-card/50",
        children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Nome" }),
            /* @__PURE__ */ jsx("input", { className: input, value: form.name, onChange: update("name"), placeholder: "O seu nome" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Telefone / WhatsApp" }),
            /* @__PURE__ */ jsx("input", { className: input, value: form.phone, onChange: update("phone"), placeholder: "+258 84 ..." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Produto" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                className: input,
                value: form.product,
                onChange: update("product"),
                placeholder: "Ex.: Chamuças de carne, Bolo de chocolate, X-Burger..."
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Quantidade" }),
            /* @__PURE__ */ jsx("input", { className: input, value: form.quantity, onChange: update("quantity"), placeholder: "Ex.: 20" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Endereço de Entrega" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                className: input,
                value: form.address,
                onChange: update("address"),
                placeholder: "Bairro, rua, referência..."
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block", children: "Observações (opcional)" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                className: input,
                rows: 3,
                value: form.notes,
                onChange: update("notes"),
                placeholder: "Preferências, horário desejado de entrega, etc."
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              className: "md:col-span-2 mt-2 bg-gold text-primary-foreground py-4 text-sm uppercase tracking-[0.25em] font-medium hover:bg-gold-soft transition-colors",
              children: "Enviar Encomenda via WhatsApp"
            }
          )
        ]
      }
    )
  ] }) });
}
function Contact() {
  const items = [
    { Icon: MapPin, label: "Localização", value: "Bairro das Mahotas, próximo às Bombas Puma — Maputo" },
    { Icon: Phone, label: "Telefone / WhatsApp", value: "+258 84 452 5894", href: "tel:+258844525894" },
    { Icon: Mail, label: "Email", value: "restauranteannet@gmail.com", href: "mailto:restauranteannet@gmail.com" }
  ];
  return /* @__PURE__ */ jsx("section", { id: "contactos", className: "relative py-28 md:py-36 bg-card/40", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsx(
      SectionTitle,
      {
        eyebrow: "Contactos",
        title: "Encomende em toda Maputo",
        description: "Estamos no Bairro das Mahotas, próximo às Bombas Puma. Entregamos em toda a cidade."
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-16 grid lg:grid-cols-3 gap-10 mb-14", children: items.map(({ Icon, label, value, href }, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, delay: i * 0.1 },
        className: "border border-border/60 p-8 hover:border-gold/60 transition-colors text-center",
        children: [
          /* @__PURE__ */ jsx(Icon, { className: "mx-auto text-gold mb-4", size: 28, strokeWidth: 1.2 }),
          /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground", children: label }),
          href ? /* @__PURE__ */ jsx("a", { href, className: "block mt-3 font-display text-xl text-cream hover:text-gold transition-colors", children: value }) : /* @__PURE__ */ jsx("div", { className: "mt-3 font-display text-xl text-cream", children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.8 },
        className: "relative overflow-hidden border border-border/60",
        children: /* @__PURE__ */ jsx(
          "iframe",
          {
            title: "Mapa Annet Restaurante — Mahotas, Maputo",
            src: "https://www.google.com/maps?q=Mahotas%20Puma%20Maputo&output=embed",
            width: "100%",
            height: "420",
            loading: "lazy",
            referrerPolicy: "no-referrer-when-downgrade",
            className: "grayscale contrast-110 opacity-90 hover:grayscale-0 transition-all duration-700"
          }
        )
      }
    )
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "relative border-t border-border/60 bg-background pt-20 pb-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 mb-14", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsx("div", { className: "font-display text-3xl text-gradient-gold", children: "Annet Restaurante" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground max-w-sm leading-relaxed", children: "Salgados, doces, bolos, X-Burger e bebidas — feitos no Bairro das Mahotas e entregues em toda a cidade de Maputo." }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-3 mt-6", children: [Instagram, Facebook, Twitter].map((Icon, i) => /* @__PURE__ */ jsx(
          "a",
          {
            href: "#",
            "aria-label": "Rede social",
            className: "w-10 h-10 border border-border/60 flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-all",
            children: /* @__PURE__ */ jsx(Icon, { size: 16 })
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-gold mb-4", children: "Navegar" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#sobre", className: "hover:text-gold", children: "Sobre" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#menu", className: "hover:text-gold", children: "Menu" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#galeria", className: "hover:text-gold", children: "Galeria" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#encomendas", className: "hover:text-gold", children: "Encomendas" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-gold mb-4", children: "Contacto" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsx("li", { children: "Bairro das Mahotas (Bombas Puma), Maputo" }),
          /* @__PURE__ */ jsx("li", { children: "+258 84 452 5894" }),
          /* @__PURE__ */ jsx("li", { children: "restauranteannet@gmail.com" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Annet Restaurante. Todos os direitos reservados."
      ] }),
      /* @__PURE__ */ jsx("div", { children: "Maputo · Moçambique" })
    ] })
  ] });
}
function WhatsAppButton() {
  const number = "258844525894";
  const text = encodeURIComponent("Olá Annet Restaurante! Gostaria de fazer uma encomenda.");
  return /* @__PURE__ */ jsx(
    motion.a,
    {
      href: `https://wa.me/${number}?text=${text}`,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "Reservar via WhatsApp",
      initial: { scale: 0, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { delay: 1.6, type: "spring", stiffness: 200 },
      className: "fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 hover:scale-110 transition-transform",
      children: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 21.785h-.003a9.87 9.87 0 01-5.031-1.378l-.36-.214-3.733.978.998-3.643-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.895 9.884zM20.52 3.448A11.815 11.815 0 0012.04 0C5.495 0 .166 5.329.164 11.876c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.68 1.448h.005c6.547 0 11.875-5.329 11.878-11.876a11.81 11.81 0 00-3.405-8.47z" }) })
    }
  );
}
function Index() {
  return /* @__PURE__ */ jsxs("main", { className: "bg-background text-foreground overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(About, {}),
    /* @__PURE__ */ jsx(MenuSection, {}),
    /* @__PURE__ */ jsx(Hours, {}),
    /* @__PURE__ */ jsx(Gallery, {}),
    /* @__PURE__ */ jsx(Reservations, {}),
    /* @__PURE__ */ jsx(Contact, {}),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(WhatsAppButton, {}),
    /* @__PURE__ */ jsx(Toaster, { theme: "dark", position: "top-center", richColors: true })
  ] });
}
export {
  Index as component
};
