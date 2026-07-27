import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { VoteOption } from '../types';
import { formatName } from '../lib/utils';

interface VoteFormProps {
  onVote: (nome: string, sexo: VoteOption) => Promise<boolean>;
  hasVotedMessage: string | null;
  disabled?: boolean;
}

export default function VoteForm({ onVote, hasVotedMessage, disabled = false }: VoteFormProps) {
  const [nome, setNome] = useState('');
  const [sexo, setSexo] = useState<VoteOption | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const formattedName = formatName(nome);

    if (!formattedName) {
      setError('Por favor, digite seu nome.');
      return;
    }

    if (formattedName.split(' ').length < 2) {
      setError('Por favor, digite seu nome e sobrenome.');
      return;
    }

    if (!sexo) {
      setError('Por favor, escolha Menino ou Menina.');
      return;
    }

    setIsSubmitting(true);
    const success = await onVote(formattedName, sexo);
    setIsSubmitting(false);

    if (success) {
      const color = sexo === 'menino' ? '#7EC8FF' : '#FFB6D9';
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: [color, '#ffffff']
      });
      
      const textSexo = sexo === 'menino' ? 'um menino 💙' : 'uma menina 💗';
      setSuccessMessage(`${formattedName}, você apostou que é ${textSexo}`);
      setTimeout(() => setSuccessMessage(null), 5000);

      setNome('');
      setSexo(null);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-xl border border-white/40 max-w-md mx-auto mb-12 relative overflow-hidden"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
        <div>
          <label htmlFor="nome" className="block text-gray-700 font-semibold mb-2">
            Seu nome
          </label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome completo"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7EC8FF] focus:ring-2 focus:ring-[#7EC8FF]/20 outline-none transition-all text-gray-800 bg-white/90"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-3">
            Escolha do sexo:
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setSexo('menino')}
              className={`flex-1 py-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 text-lg font-bold
                ${sexo === 'menino' 
                  ? 'border-[#7EC8FF] bg-[#7EC8FF]/10 text-[#7EC8FF] shadow-sm' 
                  : 'border-gray-100 bg-white text-gray-400 hover:border-[#7EC8FF]/50 hover:bg-[#7EC8FF]/5'
                }`}
            >
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${sexo === 'menino' ? 'border-[#7EC8FF]' : 'border-gray-300'}`}>
                {sexo === 'menino' && <span className="w-2.5 h-2.5 rounded-full bg-[#7EC8FF]"></span>}
              </span>
              💙 Menino
            </button>

            <button
              type="button"
              onClick={() => setSexo('menina')}
              className={`flex-1 py-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 text-lg font-bold
                ${sexo === 'menina' 
                  ? 'border-[#FFB6D9] bg-[#FFB6D9]/10 text-[#FFB6D9] shadow-sm' 
                  : 'border-gray-100 bg-white text-gray-400 hover:border-[#FFB6D9]/50 hover:bg-[#FFB6D9]/5'
                }`}
            >
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${sexo === 'menina' ? 'border-[#FFB6D9]' : 'border-gray-300'}`}>
                {sexo === 'menina' && <span className="w-2.5 h-2.5 rounded-full bg-[#FFB6D9]"></span>}
              </span>
              💗 Menina
            </button>
          </div>
        </div>

        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm font-medium text-center">
            {error}
          </motion.p>
        )}

        {hasVotedMessage && (
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-[#FFB6D9] text-center font-bold">
            {hasVotedMessage}
          </motion.p>
        )}

        {successMessage && (
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-gray-700 bg-gray-50/80 p-3 rounded-xl border border-gray-200 text-center font-bold text-sm shadow-sm">
            🎉 {successMessage}
          </motion.p>
        )}

        <button
          type="submit"
          disabled={disabled || isSubmitting}
          className="w-full py-4 mt-2 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-[#7EC8FF] to-[#FFB6D9] hover:opacity-90 transition-opacity shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Palpite'}
        </button>
      </form>
    </motion.div>
  );
}
