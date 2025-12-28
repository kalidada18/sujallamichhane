import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import ujjwalAvatar from "@/assets/ujjwal-kandel.jpg";
import diwashAvatar from "@/assets/diwash-ghimire.jpg";
import rupeshAvatar from "@/assets/rupesh-mahato.jpg";

const testimonials = [
  {
    name: "Diwash Ghimire",
    role: "College Friend",
    content: "Sujal is one of the strongest in cybersecurity around me. He genuinely understands how things work in real environments. His comfort on both red and blue team sides is rare at a student level.",
    avatar: diwashAvatar
  },
  {
    name: "Ujjwal Kandel",
    role: "Project Teammate",
    content: "Sujal is dedicated, reliable, and highly skilled. He approaches every project with focus and strong attention to detail. Any team would benefit from having him on board.",
    avatar: ujjwalAvatar
  },
  {
    name: "Rupesh Mahato",
    role: "Colleague",
    content: "Sujal is hardworking, detail-oriented, and focused. He completes tasks efficiently and accurately, willingly helps team members, and actively contributes to security-related responsibilities. His skills and dedication make him a valuable and indispensable member of any team.",
    avatar: rupeshAvatar
  }
];

export const Testimonials = () => {
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="responsive-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What people say about working with me
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <Quote className="h-6 w-6 text-primary/40 mb-4" />
              
              <p className="text-foreground/90 text-sm leading-relaxed mb-6">
                {testimonial.content}
              </p>
              
              <div className="flex items-center gap-3">
                {testimonial.avatar ? (
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-sm">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <div>
                  <div className="font-medium text-foreground text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};