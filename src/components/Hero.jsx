import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-900">
      <div className="container flex flex-col items-center text-center py-24 md:py-36">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> Md Saifullah Monir</span> 
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-4 max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-300"
        >
         A dedicated youth leader and volunteer driving community change through empowerment and inclusive action.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 flex gap-4"
        >
          
          <a href="#projects" className="px-6 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 font-semibold">View Projects</a>
        </motion.div>
      </div>
    </section>
  )
}
