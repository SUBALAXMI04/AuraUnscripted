import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 text-center relative overflow-hidden pt-32">

      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Creative Ideas.
          <br />
          Powerful Visuals.
          <br />
          <span className="text-purple-400">
            Unforgettable Stories.
          </span>
        </motion.h1>

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg">
          From video editing and ad creatives to storytelling,
          content strategy and social media content, Aura
          Unscripted helps brands, creators and organizations
          communicate with impact.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center pt50">
          <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl">
            View Our Work
          </button>

          <button className="border border-purple-500 px-8 py-4 rounded-xl">
            Start A Project
          </button>
        </div>

      </div>
    </section>
  )
}