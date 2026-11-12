import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does the Color & Style Manual include?",
    answer: "The manual includes over 50 professional color combinations, step-by-step visual guides, clothing and accessory recommendations, personalized palettes based on skin tones, and style tips for different work occasions. Everything is presented in a visual and easy-to-follow format.",
  },
  {
    question: "Who is this manual for?",
    answer: "It's specially designed for professional women between 20 and 50 years old who want to project an elegant, confident, and modern image in their workplace. Ideal for executives, entrepreneurs, consultants, and any woman who wants to dress with more confidence.",
  },
  {
    question: "How do I receive the manual after purchasing?",
    answer: "Immediately after completing your purchase, you'll receive an email with the download link. You'll also have access to your account where you can download it whenever you need.",
  },
  {
    question: "Do I need any prior fashion knowledge?",
    answer: "Not at all! The manual is designed to be completely accessible. The combinations are visual and easy to replicate, with no need for technical knowledge of fashion or color theory.",
  },
  {
    question: "What formats are available?",
    answer: "The manual is available in high-resolution PDF format, optimized to look perfect on both mobile devices and computers. You can also print it if you prefer.",
  },
];

const FAQSectionEN = () => {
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
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            Frequently asked questions
          </h2>
          <p className="text-taupe text-lg">
            Everything you need to know about the manual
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
                <AccordionTrigger className="text-left font-heading text-lg font-medium text-charcoal hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-taupe pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSectionEN;
