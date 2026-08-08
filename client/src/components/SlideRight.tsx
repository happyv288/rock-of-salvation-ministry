import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SlideRightProps {
  children: ReactNode;
  delay?: number;
}

const SlideRight = ({ children, delay = 0 }: SlideRightProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

export default SlideRight;