import { motion } from "framer-motion";
import { Github, Award, Cpu, Sparkles } from "lucide-react";

const SlideHero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 grid-pattern relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-glow-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-mono uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            Internship Pitch
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black mb-6"
        >
          <span className="text-foreground">The </span>
          <span className="text-gradient glow-text">AI-Native</span>
          <br />
          <span className="text-foreground">Architect</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card p-8 md:p-10 mb-8 max-w-2xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Shreshth Sharma
          </h2>
          
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg"
            >
              <Github className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">GitHub Campus Expert</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-glow-secondary/10 border border-glow-secondary/30 rounded-lg"
            >
              <Award className="w-4 h-4 text-glow-secondary" />
              <span className="text-sm font-medium">1 of 33 Globally</span>
            </motion.div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="text-sm">ECE @ NIT Hamirpur</span>
            </div>
            <div className="w-px h-4 bg-border hidden md:block" />
            <span className="text-sm">SPEC Leadership</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto"
        >
          What makes me <span className="text-gradient font-semibold">extraordinary</span>?
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex justify-center"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-sm animate-float">
            <span>Use arrows to navigate</span>
            <div className="flex gap-1">
              <kbd className="px-2 py-1 bg-secondary rounded text-xs border border-border">←</kbd>
              <kbd className="px-2 py-1 bg-secondary rounded text-xs border border-border">→</kbd>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SlideHero;
