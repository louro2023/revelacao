import { Vote } from '../types';
import VoteCard from './VoteCard';

interface VoteListProps {
  votes: Vote[];
}

export default function VoteList({ votes }: VoteListProps) {
  if (votes.length === 0) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 mb-16">
      <h2 className="text-2xl font-bold text-center text-gray-700 mb-8 flex items-center justify-center gap-2">
        Palpites da Família e Amigos <span className="text-[#FFB6D9]">❤️</span>
      </h2>
      
      <div className="flex flex-col gap-4">
        {votes.map((vote) => (
          <VoteCard key={vote.id} vote={vote} />
        ))}
      </div>
    </div>
  );
}
