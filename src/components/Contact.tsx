import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Mail, Download, ExternalLink, Linkedin, Twitter } from "lucide-react";

const contactLinks = [
  {
    icon: <Github className="h-6 w-6" />,
    label: "GitHub",
    url: "https://github.com/your-username",
    description: "View my code repositories"
  },
  {
    icon: <ExternalLink className="h-6 w-6" />,
    label: "GeeksforGeeks",
    url: "https://auth.geeksforgeeks.org/user/your-username",
    description: "Check my coding profile"
  },
  {
    icon: <Linkedin className="h-6 w-6" />,
    label: "LinkedIn",
    url: "https://linkedin.com/in/your-profile",
    description: "Professional network"
  },
  {
    icon: <Mail className="h-6 w-6" />,
    label: "Email",
    url: "mailto:your.email@example.com",
    description: "Send me a message"
  }
];

export function Contact() {
  const downloadResume = () => {
    // Replace with actual resume link
    window.open('#', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. 
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {contactLinks.map((contact, index) => (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="card-hover cursor-pointer group"
                  onClick={() => window.open(contact.url, '_blank')}
                >
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {contact.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{contact.label}</h3>
                        <p className="text-muted-foreground">{contact.description}</p>
                      </div>
                      <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="card-hover">
              <CardContent className="p-12">
                <h3 className="text-2xl font-bold mb-4">Ready to Collaborate?</h3>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Download my resume to learn more about my experience, skills, and projects. 
                  I'm actively seeking full-time opportunities and exciting projects to work on.
                </p>
                <Button 
                  onClick={downloadResume}
                  size="lg"
                  className="hero-gradient text-white hover:opacity-90 transition-opacity"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}