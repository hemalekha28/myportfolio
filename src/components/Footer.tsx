import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-8 border-t bg-background flex justify-center items-center"
    >
      <div className="text-muted-foreground text-center">
        <p>Hemalekha Ramesh. All rights reserved.</p>
      </div>
    </motion.footer>
  );
}
