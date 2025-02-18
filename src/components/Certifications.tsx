
import { motion } from "framer-motion";
import { Award, Timer, Cricket, GameController } from "lucide-react";

const certifications = [
  {
    title: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    date: "In Progress",
    link: "#",
    status: "progress"
  },
  {
    title: "OSCP (Offensive Security Certified Professional)",
    issuer: "Offensive Security",
    date: "In Progress",
    link: "#",
    status: "progress"
  }
];

const hobbies = [
  {
    title: "Cricket",
    type: "Sport",
    description: "Professional in batting",
    image: "/lovable-uploads/cricket.jpg"
  },
  {
    title: "Table Tennis",
    type: "Sport",
    image: "/lovable-uploads/table-tennis.jpg"
  },
  {
    title: "Valorant",
    type: "Online Game",
    image: "/lovable-uploads/valorant.jpg"
  },
  {
    title: "Free Fire",
    type: "Online Game",
    image: "/lovable-uploads/free-fire.jpg"
  },
  {
    title: "e-Football",
    type: "Online Game",
    image: "/lovable-uploads/efootball.jpg"
  }
];

export const Certifications = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#0c1428]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Certification Journey</h2>
          <p className="text-cyber-light/60">Currently pursuing advanced certifications in cybersecurity</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-2xl mx-auto mb-20">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              className="glass-card p-6 rounded-lg group cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue" />
              <div className="flex items-center gap-4 mb-4">
                <Award className="h-8 w-8 text-cyber-accent group-hover:text-cyber-gold transition-colors duration-300" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyber-accent transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-cyber-light/60">{cert.issuer}</p>
                </div>
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                    rotateY: [0, 180, 360]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Timer className="h-5 w-5 text-cyber-gold" />
                </motion.div>
              </div>
              <p className="text-cyber-light/60 text-right text-sm">{cert.date}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Hobbies</h2>
          <p className="text-cyber-light/60">Sports and Gaming Interests</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              className="glass-card p-6 rounded-lg group cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <img
                  src={hobby.image}
                  alt={hobby.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{hobby.title}</h3>
              <p className="text-sm text-cyber-light/60">{hobby.type}</p>
              {hobby.description && (
                <p className="text-sm text-cyber-accent mt-2">{hobby.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
