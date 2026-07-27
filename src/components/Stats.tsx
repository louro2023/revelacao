import { motion } from 'motion/react';
import { Vote } from '../types';

interface StatsProps {
  votes: Vote[];
}

export default function Stats({ votes }: StatsProps) {
  const total = votes.length;
  const meninos = votes.filter((v) => v.sexo === 'menino').length;
  const meninas = votes.filter((v) => v.sexo === 'menina').length;
  
  const pctMeninos = total === 0 ? 50 : Math.round((meninos / total) * 100);
  const pctMeninas = total === 0 ? 50 : Math.round((meninas / total) * 100);

  return (
    <div className="max-w-2xl mx-auto mb-12 px-4">
      <div className="flex justify-between mb-6 gap-4">
        <motion.div 
          className="flex-1 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-l-4 border-[#7EC8FF] shadow-sm flex flex-col items-center"
          whileHover={{ y: -2 }}
        >
          <span className="text-xl font-bold text-gray-700 mb-1">💙 Menino</span>
          <span className="text-3xl font-extrabold text-[#7EC8FF]">{meninos}</span>
          <span className="text-sm text-gray-500">votos</span>
        </motion.div>
        
        <motion.div 
          className="flex-1 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-r-4 border-[#FFB6D9] shadow-sm flex flex-col items-center"
          whileHover={{ y: -2 }}
        >
          <span className="text-xl font-bold text-gray-700 mb-1">💗 Menina</span>
          <span className="text-3xl font-extrabold text-[#FFB6D9]">{meninas}</span>
          <span className="text-sm text-gray-500">votos</span>
        </motion.div>
      </div>

      <div className="bg-white/60 p-5 rounded-2xl shadow-inner">
        <div className="flex justify-between text-sm font-bold mb-2">
          <span className="text-[#7EC8FF]">💙 {total > 0 ? pctMeninos : 0}%</span>
          <span className="text-[#FFB6D9]">💗 {total > 0 ? pctMeninas : 0}%</span>
        </div>
        <div className="h-6 w-full rounded-full overflow-hidden flex bg-gray-100 shadow-inner relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#7EC8FF] to-[#9ad6ff]"
            initial={{ width: '50%' }}
            animate={{ width: `${pctMeninos}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
          <motion.div 
            className="h-full bg-gradient-to-l from-[#FFB6D9] to-[#ffcbe5]"
            initial={{ width: '50%' }}
            animate={{ width: `${pctMeninas}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
        </div>
      </div>
    </div>
  );
}
