import { motion } from "framer-motion";

interface SlideProgressProps {
  currentSlide: number;
  totalSlides: number;
}

const SlideProgress = ({ currentSlide, totalSlides }: SlideProgressProps) => {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            Slide {currentSlide + 1} / {totalSlides}
          </span>
          <span className="text-xs font-mono text-primary">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              boxShadow: "0 0 20px hsl(187 100% 50% / 0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SlideProgress;
