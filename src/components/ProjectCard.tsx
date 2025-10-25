import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ExternalLink, Sparkles } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech?: string;
  index: number;
}

const ProjectCard = ({ title, description, tech, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 30px hsl(var(--primary-glow) / 0.4)",
      }}
    >
      <Card className="p-6 bg-card border-primary/20 hover:border-primary/50 transition-all relative overflow-hidden group">
        {/* Magical corner decoration */}
        <div className="absolute top-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-40 transition-opacity">
          <Sparkles className="w-full h-full text-primary rotate-12" />
        </div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-magical font-bold text-primary mb-2 flex items-center gap-2">
            {title}
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-muted-foreground mb-3">{description}</p>
          {tech && (
            <p className="text-xs text-accent font-medium">{tech}</p>
          )}
        </div>
        
        {/* Hover effect border glow */}
        <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/30 rounded-lg transition-all" />
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
