import { motion } from "framer-motion";

const FloatingCandles = () => {
  const candles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {candles.map((candle) => (
        <motion.div
          key={candle.id}
          className="absolute"
          style={{ left: candle.left, top: "-20px" }}
          animate={{
            y: ["0vh", "110vh"],
          }}
          transition={{
            duration: candle.duration * 8,
            delay: candle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: candle.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Candle flame */}
            <motion.div
              className="w-2 h-6 bg-gradient-to-t from-primary via-secondary to-primary-glow rounded-full blur-sm flicker"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {/* Candle glow */}
            <div className="absolute inset-0 w-6 h-6 -left-2 -top-1 bg-primary/30 rounded-full blur-md" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingCandles;
