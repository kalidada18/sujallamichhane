import { motion } from "framer-motion";
import { Quote, MessageSquare } from "lucide-react";

const testimonials: {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}[] = [
  {
    name: "Diwash Ghimire",
    role: "College Friend",
    company: "Cybersecurity Enthusiast",
    content: "I genuinely think Sujal is one of the strongest people around me in cybersecurity right now. What stands out most is that he's not just theory-focused—he actually cares about how things work in real environments. Sujal's strength is that he's comfortable on both sides—red team and blue team. He doesn't just understand how attacks happen; he also thinks about how they should be detected and prevented. That mindset is rare at a student level. If he keeps pushing practically, he's definitely on the right track—and it clearly shows."
  },
  {
    name: "Ujjwal Kandel",
    role: "Project Teammate",
    company: "Collaborator",
    content: "I have had the pleasure of knowing and working with Sujal and I can confidently say he is dedicated, reliable, and highly skilled. He approaches every project with focus, creativity, and a strong attention to detail. What stands out most is his willingness to learn, adapt, and consistently improve his work. He communicates clearly, meets deadlines, and takes pride in delivering quality results. Any team or client would benefit greatly from having him on board."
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

        {testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="p-6 rounded-full bg-muted mb-6">
              <MessageSquare className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Coming Soon
            </h3>
            <p className="text-muted-foreground max-w-md">
              Testimonials from clients and colleagues will appear here.
              Feel free to reach out for collaboration opportunities.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <Quote className="h-8 w-8 text-primary/40 mb-4" />
                <p className="text-foreground mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  {testimonial.avatar ? (
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-medium text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
