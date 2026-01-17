import { motion } from "framer-motion";
import { CheckCircle2, Rocket, Code2, Brain, Trophy, ArrowRight } from "lucide-react";

const checklistItems = [
  {
    icon: Brain,
    title: "Agentic AI Obsession",
    description: "Built multi-agent systems from scratch. ChainInsight's 6-agent architecture proves I don't just understand AI—I architect it.",
    highlight: true,
  },
  {
    icon: Code2,
    title: "Full-Stack Problem Solver",
    description: "C++ for performance, TypeScript for scale, Solidity for Web3, Python for ML, SQL for data. The right tool for every challenge.",
    languages: ["C++", "TypeScript", "Solidity", "Python", "SQL"],
  },
  {
    icon: Rocket,
    title: "Production-Grade Mindset",
    description: "POCs are just the beginning. I build systems meant to scale—fraud detection at 85% accuracy, payments streaming per-second.",
  },
  {
    icon: Trophy,
    title: "Competitive Edge",
    description: "3 hackathon wins aren't luck. They're proof of the drive to ship under pressure and outperform expectations.",
  },
];

const SlidePitch = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 grid-pattern relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-glow-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-mono uppercase tracking-widest mb-4">
            <Rocket className="w-4 h-4" />
            The Pitch
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-3">
            The <span className="text-gradient">Salescode.ai</span> Alignment
          </h2>
          <p className="text-muted-foreground text-lg">Why I'm the right fit</p>
        </motion.div>

        <div className="space-y-4">
          {checklistItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className={`checklist-item ${item.highlight ? "border-primary/40" : ""}`}
              style={item.highlight ? { boxShadow: "0 0 30px hsl(187 100% 50% / 0.15)" } : {}}
            >
              <div className={`p-3 rounded-xl ${item.highlight ? "bg-primary/20" : "bg-secondary"}`}>
                <item.icon className={`w-5 h-5 ${item.highlight ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                {item.languages && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs font-mono rounded"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-flex flex-col items-center gap-4 px-8 py-6">
            <p className="text-lg font-medium text-foreground">
              Ready to build the <span className="text-gradient font-bold">future of AI agents</span>
            </p>
            <div className="flex items-center gap-2 text-primary font-semibold">
              <span>Let's create something extraordinary</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SlidePitch;
