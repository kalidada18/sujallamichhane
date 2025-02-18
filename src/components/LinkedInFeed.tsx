
import { motion } from "framer-motion";
import { Linkedin, Instagram, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export const LinkedInFeed = () => {
  return (
    <section className="py-20 bg-cyber-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Connect With Me</h2>
          <p className="text-cyber-light/60 mb-8">Stay updated with my latest activities and insights</p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              variant="outline"
              size="lg"
              className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent/10"
              asChild
            >
              <a 
                href="https://linkedin.com/in/sujal-lamichhane" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin className="h-5 w-5" />
                <span>Connect on LinkedIn</span>
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
              asChild
            >
              <a 
                href="https://www.instagram.com/sujallamichhane_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram className="h-5 w-5" />
                <span>Follow on Instagram</span>
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-cyber-green text-cyber-green hover:bg-cyber-green/10"
              asChild
            >
              <a 
                href="https://wa.me/9779744259798" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
          
          <div className="linkedin-feed">
            <iframe
              src="https://www.linkedin.com/embed/feed/update/urn:li:share:7153642271670611968"
              height="570"
              width="100%"
              frameBorder="0"
              allowFullScreen
              title="Embedded LinkedIn Post"
              className="rounded-lg shadow-lg max-w-3xl mx-auto glass-card"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
