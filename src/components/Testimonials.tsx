import { motion } from "framer-motion";
import { Quote, MessageSquare, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import ujjwalAvatar from "@/assets/ujjwal-kandel.jpg";
import diwashAvatar from "@/assets/diwash-ghimire.jpg";

const testimonials: {
  name: string;
  role: string;
  content: string;
  avatar?: string;
}[] = [
  {
    name: "Diwash Ghimire",
    role: "College Friend",
    content: "Sujal is one of the strongest in cybersecurity around me. He genuinely understands how things work in real environments, not just theory. What sets him apart is his comfort on both red and blue team sides. He thinks about attacks, detection, and prevention equally well. That mindset is rare at a student level.",
    avatar: diwashAvatar
  },
  {
    name: "Ujjwal Kandel",
    role: "Project Teammate",
    content: "Sujal is dedicated, reliable, and highly skilled. He approaches every project with focus, creativity, and strong attention to detail. His willingness to learn and consistently improve stands out. Any team would benefit from having him on board.",
    avatar: ujjwalAvatar
  }
];

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
    whileHover={{ 
      y: -8, 
      scale: 1.02,
      boxShadow: "0 20px 40px -15px hsl(var(--primary) / 0.2)"
    }}
    className="group relative bg-card border border-border rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:border-primary/50 overflow-hidden h-full"
  >
    {/* Gradient overlay on hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    
    {/* Quote icon with animation */}
    <motion.div
      whileHover={{ rotate: 12, scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="relative z-10"
    >
      <Quote className="h-10 w-10 text-primary/30 group-hover:text-primary/60 transition-colors duration-300 mb-6" />
    </motion.div>

    {/* Stars rating */}
    <div className="flex gap-1 mb-4 relative z-10">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}
        >
          <Star className="h-4 w-4 fill-primary text-primary" />
        </motion.div>
      ))}
    </div>
    
    {/* Content */}
    <p className="text-foreground/90 mb-8 leading-relaxed relative z-10 group-hover:text-foreground transition-colors duration-300">
      "{testimonial.content}"
    </p>
    
    {/* Author info */}
    <div className="flex items-center gap-4 relative z-10">
      <motion.div 
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center text-primary font-bold text-lg ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
      >
        {testimonial.name.charAt(0)}
      </motion.div>
      <div>
        <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
          {testimonial.name}
        </div>
        <div className="text-sm text-muted-foreground">
          {testimonial.role}
        </div>
      </div>
    </div>

    {/* Decorative corner accent */}
    <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-primary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </motion.div>
);

export const Testimonials = () => {
  const showCarousel = testimonials.length > 2;
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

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
        ) : showCarousel ? (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[plugin.current]}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2">
                  <TestimonialCard testimonial={testimonial} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="static translate-y-0 bg-card border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300" />
              <CarouselNext className="static translate-y-0 bg-card border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300" />
            </div>
          </Carousel>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};