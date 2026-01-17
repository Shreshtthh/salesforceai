import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface SlideNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

const SlideNavigation = ({
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: SlideNavigationProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      <motion.button
        whileHover={{ scale: canGoPrev ? 1.1 : 1 }}
        whileTap={{ scale: canGoPrev ? 0.95 : 1 }}
        onClick={onPrev}
        disabled={!canGoPrev}
        className={`p-3 rounded-xl border transition-all duration-300 ${
          canGoPrev
            ? "glass-card border-primary/30 text-foreground hover:border-primary/60"
            : "bg-secondary/30 border-border/30 text-muted-foreground cursor-not-allowed"
        }`}
        style={canGoPrev ? { boxShadow: "0 0 20px hsl(187 100% 50% / 0.2)" } : {}}
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>

      <div className="flex gap-2">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="w-2 h-2 rounded-full bg-muted-foreground/30"
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: canGoNext ? 1.1 : 1 }}
        whileTap={{ scale: canGoNext ? 0.95 : 1 }}
        onClick={onNext}
        disabled={!canGoNext}
        className={`p-3 rounded-xl border transition-all duration-300 ${
          canGoNext
            ? "glass-card border-primary/30 text-foreground hover:border-primary/60"
            : "bg-secondary/30 border-border/30 text-muted-foreground cursor-not-allowed"
        }`}
        style={canGoNext ? { boxShadow: "0 0 20px hsl(187 100% 50% / 0.2)" } : {}}
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default SlideNavigation;
