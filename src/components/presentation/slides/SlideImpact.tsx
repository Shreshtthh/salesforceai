import { motion } from "framer-motion";
import { Users, Trophy, GraduationCap, Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const AnimatedCounter = ({ end, suffix = "", duration = 2 }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <span className="counter-value">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const metrics = [
  {
    icon: Users,
    value: 2200,
    suffix: "+",
    label: "Hackathon Registrations",
    description: "Led 2 MLH-sanctioned hackathons",
  },
  {
    icon: GraduationCap,
    value: 500,
    suffix: "+",
    label: "Students Mentored",
    description: "Technical workshops & training",
  },
  {
    icon: Trophy,
    value: 3000,
    suffix: "+",
    label: "Sponsorships Secured",
    prefix: "$",
    description: "For community events",
  },
  {
    icon: Heart,
    value: 95,
    suffix: "%",
    label: "Satisfaction Rate",
    description: "From workshop feedback",
  },
];

const SlideImpact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 grid-pattern relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-mono uppercase tracking-widest mb-4">
            <Trophy className="w-4 h-4" />
            Impact
          </span>
          <h2 className="text-3xl md:text-5xl font-black">
            <span className="text-gradient">Scalable</span> Leadership
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-card-hover p-4 md:p-6 text-center overflow-hidden"
            >
              <div className="inline-flex p-2 md:p-3 rounded-xl bg-primary/10 mb-3 md:mb-4">
                <metric.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              </div>
              
              <div className="mb-2 flex items-center justify-center">
                {metric.prefix && <span className="counter-value">{metric.prefix}</span>}
                <AnimatedCounter end={metric.value} suffix={metric.suffix} />
              </div>
              
              <h3 className="metric-label mb-1 md:mb-2 text-xs md:text-sm">{metric.label}</h3>
              <p className="text-[10px] md:text-xs text-muted-foreground">{metric.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-flex items-center gap-4 px-6 py-4">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-glow-secondary border-2 border-background"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Building communities that <span className="text-primary font-semibold">scale</span>
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SlideImpact;
