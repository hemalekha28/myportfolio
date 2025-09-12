import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-8 border-t bg-background"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-muted-foreground mb-4 md:mb-0">
            <p className="flex items-center">
              Built with <Heart className="h-4 w-4 mx-1 text-red-500" fill="currentColor" /> 
              using React & Tailwind CSS
            </p>
          </div>
          <div className="text-muted-foreground">
            <p>&copy; 2024 Full Stack Developer. All rights reserved.</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}