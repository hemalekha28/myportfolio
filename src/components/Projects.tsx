import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack MERN application with user authentication, shopping cart, payment integration, and admin dashboard.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Nodemailer"],
    githubUrl: "#"
  },
  {
    title: "Google drive clone",
    description: "Built a Google Drive Clone using MERN stack with file upload, storage,rename,delete permanently,moving to trash and authentication features.",
    technologies: ["React", "Node.js", "Express", "Cloudinary","MongoDB"],
    githubUrl: "https://github.com/hemalekha28/google-drive-frontend",
    liveUrl: "https://google-drive-frontend-rkc3.vercel.app/"
  },
  {
    title: "Low-Cost Health Care Locator",
    description: "Built a Low-Cost Healthcare Locator that helps users find nearby affordable clinics, pharmacies, and health camps with pricing filters and ratings. Integrated geolocation, search, and route directions for quick access to care.",
    technologies: ["React", "Express", "Node", "OpenStreet-Map", "HTML","CSS","MongoDB"],
    githubUrl: "https://github.com/hemalekha28/low-cost-health-care-locator",
  },
  {
    title: "Speech-to-text Recognition",
    description: "Implemented a Speech-to-Text recognition app that transcribes audio in real-time and supports multi-language uploads with timestamps and export to text/JSON. Includes playback, edit, and download features for notes and accessibility",
    technologies: ["React","Node","Express","Webkit","MongoDB"],
    githubUrl: "https://github.com/hemalekha28/speech-to-text-frontend",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my recent work showcasing full-stack development skills and problem-solving abilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full card-hover">
                <CardHeader>
                  <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}