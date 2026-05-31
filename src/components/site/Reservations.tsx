import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import { SectionTitle } from "./SectionTitle";

const WHATSAPP_NUMBER = "258844525894";

const schema = z.object({
  name: z.string().trim().min(2, "Nome muito curto").max(80),
  phone: z.string().trim().min(7, "Telefone inválido").max(20).regex(/^[+\d\s-]+$/, "Telefone inválido"),
  product: z.string().trim().min(2, "Indique o produto").max(200),
  quantity: z.string().trim().min(1, "Quantidade obrigatória").max(20),
  address: z.string().trim().min(4, "Endereço obrigatório").max(200),
  notes: z.string().trim().max(300).optional(),
});

export function Reservations() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    product: "",
    quantity: "1",
    address: "",
    notes: "",
  });

  const update = (k: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Verifique os dados");
      return;
    }
    const { name, phone, product, quantity, address, notes } = res.data;
    const msg = encodeURIComponent(
      `Olá Annet Restaurante! Gostaria de fazer uma encomenda.\n\n` +
        `Nome: ${name}\nTelefone: ${phone}\nProduto: ${product}\nQuantidade: ${quantity}\nEndereço de entrega: ${address}` +
        (notes ? `\nObservações: ${notes}` : ""),
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
    toast.success("A abrir WhatsApp para concluir a encomenda...");
  };

  const input =
    "w-full bg-transparent border border-border/60 px-4 py-3 text-cream placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors";

  return (
    <section id="encomendas" className="relative py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle
          eyebrow="Encomendas"
          title="Faça a sua Encomenda"
          description="Preencha o pedido e confirmamos a entrega via WhatsApp em minutos. Entregamos em toda a cidade de Maputo."
        />

        <motion.form
          onSubmit={handle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 grid md:grid-cols-2 gap-5 border border-border/60 p-8 md:p-12 bg-card/50"
        >
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Nome</label>
            <input className={input} value={form.name} onChange={update("name")} placeholder="O seu nome" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Telefone / WhatsApp</label>
            <input className={input} value={form.phone} onChange={update("phone")} placeholder="+258 84 ..." />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Produto</label>
            <input
              className={input}
              value={form.product}
              onChange={update("product")}
              placeholder="Ex.: Chamuças de carne, Bolo de chocolate, X-Burger..."
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Quantidade</label>
            <input className={input} value={form.quantity} onChange={update("quantity")} placeholder="Ex.: 20" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Endereço de Entrega</label>
            <input
              className={input}
              value={form.address}
              onChange={update("address")}
              placeholder="Bairro, rua, referência..."
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">Observações (opcional)</label>
            <textarea
              className={input}
              rows={3}
              value={form.notes}
              onChange={update("notes")}
              placeholder="Preferências, horário desejado de entrega, etc."
            />
          </div>
          <button
            type="submit"
            className="md:col-span-2 mt-2 bg-gold text-primary-foreground py-4 text-sm uppercase tracking-[0.25em] font-medium hover:bg-gold-soft transition-colors"
          >
            Enviar Encomenda via WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
}