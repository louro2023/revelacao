import { motion } from 'motion/react';
import { Baby } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center mb-10">
      <div className="flex justify-center mb-4 text-gray-500">
        <Baby size={48} strokeWidth={1.5} />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#7EC8FF] to-[#FFB6D9] mb-4 drop-shadow-sm">
        Menino ou Menina?
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8 font-medium">
        Estamos esperando nosso bebê e queremos saber o seu palpite!
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-xl font-bold">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <span className="text-sm text-gray-500 mb-1 font-medium uppercase tracking-wider">Se for menino</span>
          <span className="text-[#7EC8FF] text-2xl drop-shadow-sm">💙 Enrico Moura Louro</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <span className="text-sm text-gray-500 mb-1 font-medium uppercase tracking-wider">Se for menina</span>
          <span className="text-[#FFB6D9] text-2xl drop-shadow-sm">💗 Laura Moura Louro</span>
        </motion.div>
      </div>
    </header>
  );
}
