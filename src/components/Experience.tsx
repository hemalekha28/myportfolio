import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Tech Solutions Inc.",
    duration: "Jun 2024 - Aug 2024",
    location: "Remote",
    description: "Developed responsive web applications using MERN stack, collaborated with senior developers on code reviews, and implemented new features that improved user engagement by 25%.",
    technologies: ["React", "Node.js", "MongoDB", "Express"]
  },
  {
    role: "Software Development Intern",
    company: "Digital Innovations Ltd.",
    duration: "Jan 2024 - May 2024",
    location: "New York, NY",
    description: "Built RESTful APIs using Python and Flask, optimized database queries resulting in 40% performance improvement, and participated in agile development process.",
    technologies: ["Python", "Flask", "PostgreSQL", "Git"]
  },
  {
    role: "Programming Tutor",
    company: "University Coding Center",
    duration: "Sep 2023 - Present",
    location: "Campus",
    description: "Mentor students in C, Java, and Python programming fundamentals, assist with debugging and problem-solving techniques, and conduct weekly coding workshops.",
    technologies: ["C", "Java", "Python", "Teaching"]
  }
];

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024"
  },
  {
    name: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2024"
  },
  {
    name: "Oracle Certified Associate Java SE",
    issuer: "Oracle",
    date: "2023"
  },
  {
    name: "Meta Frontend Developer Certificate",
    issuer: "Meta (Coursera)",
    date: "2023"
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Building real-world experience through internships and projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mb-20">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-hover">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="text-xl mb-1">{experience.role}</CardTitle>
                      <p className="text-lg font-medium text-primary">{experience.company}</p>
                    </div>
                    <div className="flex flex-col md:items-end mt-2 md:mt-0">
                      <div className="flex items-center text-muted-foreground mb-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {experience.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        {experience.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{experience.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Continuous learning and professional development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-hover">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-2">{cert.name}</h4>
                  <p className="text-primary font-medium mb-1">{cert.issuer}</p>
                  <p className="text-muted-foreground">{cert.date}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}