import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué incluye la membresía Colores que Comunican?",
    answer: "Incluye un quiz de estilo personalizado, nuevas combinaciones de outfits cada mes, guías de accesorios para completar cada look, actualizaciones continuas de contenido y acceso a la comunidad.",
  },
  {
    question: "¿Para quién es esta membresía?",
    answer: "Está diseñada para mujeres que desean proyectar una imagen elegante, segura y moderna. Es ideal para profesionales, emprendedoras y cualquier mujer que quiera vestir con mayor confianza e intención.",
  },
  {
    question: "¿Cómo accedo al contenido después de inscribirme?",
    answer: "Al completar tu inscripción recibirás por correo las indicaciones para acceder a la membresía y comenzar tu quiz de estilo. Cada mes encontrarás contenido nuevo dentro de tu espacio de miembro.",
  },
  {
    question: "¿Necesito conocimientos previos de moda?",
    answer: "No. Todo el contenido es visual, práctico y fácil de aplicar. Las recomendaciones te acompañan paso a paso, sin necesidad de conocimientos técnicos de moda o colorimetría.",
  },
  {
    question: "¿Cómo funciona el cobro y puedo cancelar?",
    answer: "La membresía cuesta $9.99 USD al mes. El cobro es mensual y puedes cancelar cuando quieras para evitar futuras renovaciones.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-2">
            Preguntas frecuentes
          </h2>
          <p className="text-taupe text-lg">
            Todo lo que necesitas saber sobre la membresía
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-xl px-6 border-none elegant-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-heading text-lg font-medium text-charcoal">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <p className="text-taupe leading-relaxed">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
