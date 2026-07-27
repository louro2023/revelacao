import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { Vote } from '../types';

interface VoteCardProps {
  vote: Vote;
}

export default function VoteCard({ vote }: VoteCardProps) {
  const isMenino = vote.sexo === 'menino';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className={`bg-white/90 backdrop-blur-sm p-4 md:p-5 rounded-2xl shadow-sm border-l-4 flex flex-col md:flex-row md:items-center justify-between gap-4
        ${isMenino ? 'border-l-[#7EC8FF]' : 'border-l-[#FFB6D9]'}
        hover:shadow-md transition-all
      `}
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${isMenino ? 'bg-[#7EC8FF]/10 text-[#7EC8FF]' : 'bg-[#FFB6D9]/10 text-[#FFB6D9]'}`}>
          <User size={20} />
        </div>
        <span className="font-bold text-gray-800 text-lg">{vote.nome}</span>
      </div>
      
      <div className={`font-semibold px-4 py-2 rounded-full text-sm flex items-center justify-center gap-2 self-start md:self-auto
        ${isMenino ? 'bg-[#7EC8FF]/10 text-[#7EC8FF]' : 'bg-[#FFB6D9]/10 text-[#FFB6D9]'}
      `}>
        {isMenino ? '💙 Apostou em MENINO' : '💗 Apostou em MENINA'}
      </div>
    </motion.div>
  );
}
