import { motion } from "framer-motion";
import { Bot, Zap, Shield, Brain, Network, Code2 } from "lucide-react";

const projects = [
  {
    name: "ChainInsight",
    subtitle: "6-Agent AI System",
    description: "Multi-agent reasoning pipeline built with Gemini API for autonomous decision-making and complex problem decomposition.",
    icon: Brain,
    tags: ["Gemini API", "Multi-Agent", "Reasoning"],
    highlight: "Hackathon Winner",
    color: "primary" as const,
  },
  {
    name: "StreamPay",
    subtitle: "Per-Second Streaming Payments",
    description: "Real-time payment streaming on Somnia blockchain with LLM-based fraud detection achieving 85% accuracy.",
    icon: Zap,
    tags: ["Somnia", "LLM Fraud Detection", "Web3"],
    highlight: "85% Fraud Detection",
    color: "secondary" as const,
  },
];

const techCards = [
  { icon: Network, label: "Reasoning Pipelines", desc: "Chain-of-thought agent orchestration" },
  { icon: Code2, label: "System Architecture", desc: "Scalable microservices design" },
  { icon: Shield, label: "Security First", desc: "LLM-powered threat detection" },
];

const SlideProjects = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 grid-pattern relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-glow-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-mono uppercase tracking-widest mb-4">
            <Bot className="w-4 h-4" />
            Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-black">
            <span className="text-gradient">Architecting</span> Autonomous Systems
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            3 Hackathon Wins · $2,300+ Total Prizes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-card-hover p-6 md:p-8"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${project.color === "primary" ? "bg-primary/10" : "bg-glow-secondary/10"}`}>
                  <project.icon className={`w-6 h-6 ${project.color === "primary" ? "text-primary" : "text-glow-secondary"}`} />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  project.color === "primary" 
                    ? "bg-primary/20 text-primary" 
                    : "bg-glow-secondary/20 text-glow-secondary"
                }`}>
                  {project.highlight}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                {project.name}
              </h3>
              <p className={`text-sm font-medium mb-3 ${project.color === "primary" ? "text-primary" : "text-glow-secondary"}`}>
                {project.subtitle}
              </p>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-secondary/50 rounded-lg text-xs text-muted-foreground font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid md:grid-cols-3 gap-4"
        >
          {techCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="glass-card p-5 text-center"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-3">
                <card.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{card.label}</h4>
              <p className="text-xs text-muted-foreground">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SlideProjects;
