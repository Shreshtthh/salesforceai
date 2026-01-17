import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SlideProgress from "./SlideProgress";
import SlideNavigation from "./SlideNavigation";
import SlideHero from "./slides/SlideHero";
import SlideProjects from "./slides/SlideProjects";
import SlideImpact from "./slides/SlideImpact";
import SlidePitch from "./slides/SlidePitch";

const slides = [
  { id: 0, component: SlideHero },
  { id: 1, component: SlideProjects },
  { id: 2, component: SlideImpact },
  { id: 3, component: SlidePitch },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const goToPrev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <SlideProgress currentSlide={currentSlide} totalSlides={slides.length} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
          }}
          className="absolute inset-0"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      <SlideNavigation
        onPrev={goToPrev}
        onNext={goToNext}
        canGoPrev={currentSlide > 0}
        canGoNext={currentSlide < slides.length - 1}
      />
    </div>
  );
};

export default Presentation;
