import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bagModels, quoteLink } from "@/lib/product-catalog";
import { corporateBags } from "@/lib/salamandra";

const fieldClass = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";
const BagQuoteForm = () => {
  const [material, setMaterial] = useState("Cambrella");
  const [error, setError] = useState("");
  const models = bagModels.filter(item => item.material === material);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    try {
      const url = quoteLink({ name: String(data.get("name") || "").trim(), company: String(data.get("company") || "").trim(), phone: String(data.get("phone") || "").trim(), material, model: String(data.get("model") || ""), quantity: Number(data.get("quantity")), colors: Number(data.get("colors")), message: String(data.get("message") || "").trim() });
      setError(""); window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) { setError(err instanceof Error ? err.message : "Revisa los datos de tu cotización."); }
  };
  return <section id="cotiza" className="section-padding bg-secondary scroll-mt-20"><div className="max-w-4xl mx-auto"><p className="text-xs text-taupe mb-4">TU MARCA, CON PROPÓSITO</p><h2 className="font-heading text-4xl sm:text-5xl italic tracking-normal mb-10">Cotiza tus bolsos</h2><form onSubmit={submit} className="grid sm:grid-cols-2 gap-6">
    <label className="text-sm space-y-2"><span className="block">Nombre</span><input className={fieldClass} name="name" required maxLength={100} autoComplete="name" /></label>
    <label className="text-sm space-y-2"><span className="block">Empresa</span><input className={fieldClass} name="company" required maxLength={120} autoComplete="organization" /></label>
    <label className="text-sm space-y-2"><span className="block">Teléfono</span><input className={fieldClass} name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
    <label className="text-sm space-y-2" htmlFor="quote-material"><span className="block">Material</span><select id="quote-material" aria-label="Material" className={fieldClass} name="material" value={material} onChange={e => setMaterial(e.target.value)}>{["Cambrella", "Lona", "Lienzo", "Yute"].map(m => <option key={m}>{m}</option>)}</select></label>
    <label className="text-sm space-y-2" htmlFor="quote-model"><span className="block">Modelo</span><select id="quote-model" aria-label="Modelo" className={fieldClass} name="model" key={material} required>{models.map(m => <option key={m.model}>{m.model}</option>)}</select></label>
    <label className="text-sm space-y-2"><span className="block">Cantidad (mínimo 100)</span><input className={fieldClass} name="quantity" type="number" min={corporateBags.minimumUnits} step={1} defaultValue={100} required /></label>
    <label className="text-sm space-y-2"><span className="block">Número de colores de impresión</span><input className={fieldClass} name="colors" type="number" min={1} step={1} defaultValue={1} required /></label>
    <label className="text-sm space-y-2 sm:col-span-2"><span className="block">Mensaje</span><textarea className={fieldClass} name="message" rows={4} maxLength={2000} /></label>
    {error && <p role="alert" className="sm:col-span-2 text-destructive">{error}</p>}
    <div className="sm:col-span-2"><Button variant="hero" size="xl" type="submit" className="px-6 tracking-normal whitespace-normal h-auto min-h-14 py-4"><MessageCircle />Cotizar por WhatsApp</Button></div>
  </form></div></section>;
};
export default BagQuoteForm;