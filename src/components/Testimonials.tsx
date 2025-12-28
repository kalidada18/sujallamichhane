import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextTestimonial]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section className="py-16 sm:py-20 bg-muted/30 overflow-hidden">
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

        {/* Carousel Container */}
        <div 
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-12 z-10 p-2 rounded-full bg-card border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-12 z-10 p-2 rounded-full bg-card border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>

          {/* Testimonial Card */}
          <div className="relative h-[320px] sm:h-[280px] flex items-center justify-center px-8 sm:px-4">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                }}
                className="absolute w-full bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-lg"
              >
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                
                <p className="text-foreground/90 text-sm sm:text-base leading-relaxed mb-6 italic">
                  "{testimonials[currentIndex].content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse" />
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/30 relative z-10"
                    />
                  </motion.div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-primary w-8" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-rotation indicator */}
          <div className="text-center mt-4">
            <span className="text-xs text-muted-foreground/50">
              {isPaused ? "Paused" : "Auto-rotating"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
