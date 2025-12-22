import { motion } from "framer-motion";
import { Mountain, Flame, Users, Music, Target, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const interests = [
  {
    icon: Mountain,
    title: "Trekking & Hikes",
    description: "Exploring mountain trails and embracing nature's challenges",
    color: "from-emerald-500/20 to-green-600/20",
    iconColor: "text-emerald-400"
  },
  {
    icon: Flame,
    title: "Campfire Nights",
    description: "Stories under the stars with warmth and good company",
    color: "from-orange-500/20 to-red-600/20",
    iconColor: "text-orange-400"
  },
  {
    icon: Users,
    title: "Travelling with Friends",
    description: "Adventures are better when shared with great people",
    color: "from-blue-500/20 to-indigo-600/20",
    iconColor: "text-blue-400"
  },
  {
    icon: Music,
    title: "Listening to Songs",
    description: "Music fuels the soul and inspires the journey",
    color: "from-purple-500/20 to-pink-600/20",
    iconColor: "text-purple-400"
  }
];

const lifestyleImages = [
  "/sujal-uploads/048953bd-e005-4292-8ffc-47f1ed16f3f0.png",
  "/sujal-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png",
  "/sujal-uploads/19ddbe24-f3ac-4a03-82fb-a98388814a97.png"
];

export const LifestyleAboutMe = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % lifestyleImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + lifestyleImages.length) % lifestyleImages.length);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-white mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          About Me
        </motion.h2>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Large Image Carousel - Spans 2 rows on larger screens */}
          <motion.div
            className="relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 row-span-2 min-h-[400px] lg:min-h-[500px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={lifestyleImages[currentImage]}
              alt="Lifestyle"
              className="w-full h-full object-cover"
            />
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {lifestyleImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentImage ? "bg-white w-6" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Intro Card */}
          <motion.div
            className="rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Hi, I'm Sujal
            </h3>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              Beyond cybersecurity, I find peace in mountains, joy in campfires, 
              and energy in music. Every adventure teaches something new.
            </p>
          </motion.div>

          {/* Consistency Card */}
          <motion.div
            className="rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 backdrop-blur-sm border border-indigo-500/20 p-6 sm:p-8 flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-4">
              <Target className="w-7 h-7 text-indigo-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Consistency
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              In whatever I do — whether it's work, learning, or adventures — 
              consistency is my superpower.
            </p>
          </motion.div>

          {/* Interest Cards Grid */}
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              className={`rounded-3xl bg-gradient-to-br ${interest.color} backdrop-blur-sm border border-white/10 p-5 sm:p-6 hover:scale-[1.02] transition-transform cursor-default`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 3) }}
            >
              <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-3`}>
                <interest.icon className={`w-6 h-6 ${interest.iconColor}`} />
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-white mb-1">
                {interest.title}
              </h4>
              <p className="text-gray-400 text-sm">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
