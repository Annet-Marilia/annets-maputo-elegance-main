import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { MenuSection } from "@/components/site/Menu";
import { Hours } from "@/components/site/Hours";
import { Gallery } from "@/components/site/Gallery";
import { Reservations } from "@/components/site/Reservations";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Toaster } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Annet Restaurante — Salgados, Doces e Bolos com Entrega em Maputo" },
      {
        name: "description",
        content:
          "Annet Restaurante: salgados, doces, bolos, X-Burger e bebidas no Bairro das Mahotas, Maputo. Encomendas via WhatsApp com entrega em toda a cidade.",
      },
      { property: "og:title", content: "Annet Restaurante — Maputo" },
      {
        property: "og:description",
        content: "Salgados, doces, bolos e bebidas com entrega em toda Maputo. Encomende via WhatsApp.",
      },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FoodEstablishment",
          name: "Annet Restaurante",
          servesCuisine: ["Salgados", "Doces", "Bolos", "Fast Food"],
          priceRange: "$$",
          areaServed: "Maputo",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Bairro das Mahotas (próximo às Bombas Puma)",
            addressLocality: "Maputo",
            addressRegion: "Maputo",
            addressCountry: "MZ",
          },
          telephone: "+258844525894",
          email: "restauranteannet@gmail.com",
          openingHours: ["Mo-Fr 08:00-22:00", "Sa-Su 10:00-23:00"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Hours />
      <Gallery />
      <Reservations />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <Toaster theme="dark" position="top-center" richColors />
    </main>
  );
}
