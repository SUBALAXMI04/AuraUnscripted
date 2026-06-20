import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="fixed top-20 left-10 w-96 h-96 bg-purple-700/20 blur-[140px] rounded-full -z-10"
      />

      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="fixed bottom-20 right-10 w-96 h-96 bg-fuchsia-600/20 blur-[140px] rounded-full -z-10"
      />
    </>
  );
}