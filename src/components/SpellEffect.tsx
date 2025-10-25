import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface SpellEffectProps {
  delay?: number;
}

const SpellEffect = ({ delay = 0 }: SpellEffectProps) => {
  return (
    <motion.div
      className="absolute"
      initial={{ scale: 0, rotate: 0, opacity: 0 }}
      animate={{ scale: [0, 1.5, 0], rotate: 360, opacity: [0, 1, 0] }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    >
      <Sparkles className="w-6 h-6 text-primary" />
    </motion.div>
  );
};

export default SpellEffect;
