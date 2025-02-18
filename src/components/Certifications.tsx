
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2023",
    link: "#"
  },
  {
    title: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    date: "2023",
    link: "#"
  },
  {
    title: "OSCP (Offensive Security Certified Professional)",
    issuer: "Offensive Security",
    date: "In Progress",
    link: "#"
  }
];

export const Certifications = () => {
  return (
    <section className="py-20 bg-[#0A1020]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Certifications</h2>
          <p className="text-cyber-light/60">Professional certifications and achievements</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-lg group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <Award className="h-8 w-8 text-cyber-accent group-hover:text-cyber-gold transition-colors duration-300" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyber-accent transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-cyber-light/60">{cert.issuer}</p>
                </div>
                <ExternalLink className="h-5 w-5 text-cyber-light/40 group-hover:text-cyber-accent transition-colors duration-300" />
              </div>
              <p className="text-cyber-light/60 text-right text-sm">{cert.date}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
