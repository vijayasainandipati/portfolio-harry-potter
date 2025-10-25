import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  icon?: string;
  index: number;
}

const SkillBar = ({ name, level, icon, index }: SkillBarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="mb-6"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-foreground font-magical font-semibold flex items-center gap-2">
          {icon && <span>{icon}</span>}
          {name}
        </span>
        <span className="text-primary text-sm">{level}%</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden border border-primary/20">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-full bg-gradient-magic rounded-full relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SkillBar;
