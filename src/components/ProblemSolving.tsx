import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Trophy, Target, ExternalLink } from "lucide-react";

const stats = [
  {
    icon: <Code className="h-8 w-8" />,
    label: "Problems Solved",
    value: "250+",
    color: "text-green-500"
  },
  {
    icon: <Trophy className="h-8 w-8" />,
    label: "Contest Rating",
    value: "1650+",
    color: "text-yellow-500"
  },
  {
    icon: <Target className="h-8 w-8" />,
    label: "Success Rate",
    value: "85%",
    color: "text-blue-500"
  }
];

export function ProblemSolving() {
  const openGeeksForGeeks = () => {
    window.open('https://auth.geeksforgeeks.org/user/your-username', '_blank');
  };

  return (
    <section id="problem-solving" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Problem <span className="gradient-text">Solving</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about algorithmic challenges and competitive programming
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center card-hover">
                  <CardContent className="p-8">
                    <div className={`inline-flex items-center justify-center mb-4 ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="card-hover">
              <CardContent className="p-12">
                <div className="max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4">GeeksforGeeks Profile</h3>
                  <p className="text-muted-foreground mb-8">
                    Actively solving coding challenges across various difficulty levels, 
                    focusing on data structures, algorithms, and competitive programming. 
                    Check out my problem-solving journey and coding statistics.
                  </p>
                  <Button 
                    onClick={openGeeksForGeeks}
                    size="lg"
                    className="hero-gradient text-white hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="mr-2 h-5 w-5" />
                    View GeeksforGeeks Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <Card className="card-hover">
              <CardContent className="p-8">
                <h4 className="text-xl font-semibold mb-6 text-center">Core Problem Solving Skills</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "Dynamic Programming",
                    "Graph Algorithms", 
                    "Tree Traversals",
                    "Sorting & Searching",
                    "Greedy Algorithms",
                    "Backtracking",
                    "String Algorithms",
                    "Binary Search"
                  ].map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      className="text-center p-3 bg-muted/50 rounded-lg"
                    >
                      <span className="text-sm font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}