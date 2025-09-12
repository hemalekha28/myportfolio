import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b"
    >
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-bold gradient-text"
        >
          Portfolio
        </motion.div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['about', 'projects', 'skills', 'experience', 'contact'].map((item, index) => (
            <motion.button
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => scrollToSection(item)}
              className="text-sm font-medium hover:text-primary transition-colors capitalize"
            >
              {item}
            </motion.button>
          ))}
        </div>

        <ThemeToggle />
      </nav>
    </motion.header>
  );
}