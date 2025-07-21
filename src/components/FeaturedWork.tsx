import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const featuredProjects = [
  {
    title: "Multi-Layer Security Integration",
    description: "Comprehensive security solution integrating SIEM, firewall management, and threat detection systems.",
    image: "/lovable-uploads/7aea702d-3f2b-469a-bb3e-6253e18d01d7.png",
    tags: ["SIEM", "Firewall", "Threat Detection"],
    link: "/projects"
  },
  {
    title: "Digital Forensics Analysis",
    description: "Advanced forensic analysis toolkit for investigating cybersecurity incidents and data breaches.",
    image: "/lovable-uploads/c2d208a2-4340-48b7-9992-95f3ff6252c3.png",
    tags: ["Forensics", "Investigation", "Analysis"],
    link: "/projects"
  },
  {
    title: "Network Penetration Testing",
    description: "Comprehensive penetration testing framework for identifying vulnerabilities and security gaps.",
    image: "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png",
    tags: ["PenTest", "Vulnerability", "Security"],
    link: "/projects"
  }
];

export const FeaturedWork = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#091123] to-[#0A1020]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 font-poppins">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Security Projects</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore my latest cybersecurity projects showcasing advanced threat detection, 
            digital forensics, and comprehensive security solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium border border-cyan-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Link
                    to={project.link}
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors group-hover:translate-x-1 transform duration-200"
                  >
                    <span className="font-medium">View Project</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <Link to="/projects">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};