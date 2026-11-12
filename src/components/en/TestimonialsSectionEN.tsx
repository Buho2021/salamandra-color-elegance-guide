import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carolina Mendoza",
    role: "Marketing Director",
    location: "Madrid, Spain",
    quote: "This manual completely changed the way I dress for work. Now I constantly receive compliments and feel so much more confident.",
  },
  {
    name: "Ana Lucía Paredes",
    role: "Corporate Lawyer",
    location: "London, UK",
    quote: "The combinations are so easy to follow. In less than a week, I already had outfits planned for the entire month.",
  },
  {
    name: "María José Torres",
    role: "Financial Consultant",
    location: "Miami, USA",
    quote: "I invested less than what I spend on a business lunch and the return has been incredible. My professional image has never been so cohesive.",
  },
];

const TestimonialsSectionEN = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            What our readers say
          </h2>
          <p className="text-taupe text-lg">
            Professional women who have already transformed their image
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-cream rounded-2xl p-8 relative"
            >
              <Quote className="w-8 h-8 text-rose-dark/30 absolute top-6 right-6" />
              
              <p className="text-charcoal leading-relaxed mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose to-capri flex items-center justify-center">
                  <span className="font-heading text-lg font-semibold text-charcoal">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-charcoal">{testimonial.name}</p>
                  <p className="text-sm text-taupe">{testimonial.role}</p>
                  <p className="text-xs text-taupe">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSectionEN;
