import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[100] h-1 origin-left bg-blue-700"
      style={{
        scaleX: scrollYProgress,
        width: "100%",
      }}
    />
  );
};

export default ScrollProgress;