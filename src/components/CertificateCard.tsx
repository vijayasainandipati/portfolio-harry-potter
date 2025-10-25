import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

interface CertificateCardProps {
  title: string;
  org: string;
  icon: string;
  imagePath: string;
  index: number;
}

const CertificateCard = ({ title, org, icon, imagePath, index }: CertificateCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
    >
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Card className="parchment p-6 hover:scale-105 transition-transform cursor-pointer hover:border-primary">
            <div className="flex items-start gap-4">
              <span className="text-4xl">{icon}</span>
              <div>
                <h3 className="text-xl font-magical font-bold text-primary mb-1">
                  {title}
                </h3>
                <p className="text-muted-foreground">{org}</p>
                <p className="text-sm text-primary/70 mt-2">Click to view certificate</p>
              </div>
            </div>
          </Card>
        </DialogTrigger>
        <DialogContent className="max-w-4xl w-full p-4 bg-background/95 backdrop-blur">
          <div className="relative w-full">
            <img
              src={imagePath}
              alt={`${title} Certificate`}
              className="w-full h-auto rounded-lg border-2 border-primary/30"
            />
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default CertificateCard;
