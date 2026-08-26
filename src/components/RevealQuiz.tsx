import { FormEvent, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { formatName } from '../lib/utils';
import { Vote, VoteOption } from '../types';

interface RevealQuizProps {
  votes: Vote[];
  isLoading: boolean;
  onVote: (nome: string, sexo: VoteOption) => Promise<boolean>;
  onReveal: () => void;
}

type Stage = 'name' | 'riddle-one' | 'riddle-two' | 'guess' | 'result';

const normalizeName = (name: string) =>
  formatName(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');

export default function RevealQuiz({ votes, isLoading, onVote, onReveal }: RevealQuizProps) {
  const [stage, setStage] = useState<Stage>('name');
  const [name, setName] = useState('');
  const [participantName, setParticipantName] = useState('');
  const [guess, setGuess] = useState<VoteOption | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [riddleFeedback, setRiddleFeedback] = useState<string | null>(null);

  const firstName = participantName.split(' ')[0];
  const guessedCorrectly = guess === 'menina';

  const celebrate = () => {
    confetti({
      particleCount: 160,
      spread: 90,
      startVelocity: 35,
      origin: { y: 0.62 },
      colors: ['#FF8FC7', '#FFB6D9', '#FBD5E5', '#ffffff', '#c8a9ee'],
    });
  };

  const revealResult = (savedGuess: VoteOption) => {
    setGuess(savedGuess);
    setStage('result');
    onReveal();
    window.setTimeout(celebrate, 250);
  };

  const handleNameSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const formattedName = formatName(name);
    if (!formattedName) {
      setError('Digite seu nome para começar a brincadeira.');
      return;
    }

    if (formattedName.split(' ').length < 2) {
      setError('Use o mesmo nome e sobrenome do seu palpite.');
      return;
    }

    const previousVote = votes.find(
      (vote) => normalizeName(vote.nome) === normalizeName(formattedName),
    );

    setParticipantName(previousVote?.nome ?? formattedName);

    if (previousVote) {
      revealResult(previousVote.sexo);
      return;
    }

    setStage('riddle-one');
  };

  const answerRiddle = (feedback: string, nextStage: Stage) => {
    setRiddleFeedback(feedback);
    window.setTimeout(() => {
      setRiddleFeedback(null);
      setStage(nextStage);
    }, 900);
  };

  const handleGuess = async (selectedGuess: VoteOption) => {
    setGuess(selectedGuess);
    setIsSubmitting(true);
    await onVote(participantName, selectedGuess);
    setIsSubmitting(false);
    revealResult(selectedGuess);
  };

  const restart = () => {
    setStage('name');
    setName('');
    setParticipantName('');
    setGuess(null);
    setError(null);
    setRiddleFeedback(null);
  };

  return (
    <section className="mx-4 mb-12 md:mx-auto max-w-2xl" aria-labelledby="reveal-title">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-xl backdrop-blur-md md:p-10">
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7EC8FF] via-[#c8a9ee] to-[#FFB6D9]"
          aria-hidden="true"
        />
        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FFB6D9]/20 blur-2xl" />
        <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#7EC8FF]/15 blur-2xl" />

        <AnimatePresence mode="wait">
          {stage === 'name' && (
            <motion.div
              key="name"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="relative text-center"
            >
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#c8a9ee]/15 px-4 py-2 text-sm font-bold text-[#8062a5]">
                <Sparkles size={16} aria-hidden="true" />
                O grande segredo chegou
              </span>
              <h2 id="reveal-title" className="mb-3 text-3xl font-extrabold text-gray-700 md:text-4xl">
                Pronto para a revelação?
              </h2>
              <p className="mx-auto mb-7 max-w-lg leading-relaxed text-gray-600">
                Digite o mesmo nome usado no palpite. Se você já participou, vamos direto ao
                resultado; se ainda não, algumas pistas esperam por você.
              </p>

              <form onSubmit={handleNameSubmit} className="mx-auto max-w-md text-left">
                <label htmlFor="reveal-name" className="mb-2 block font-semibold text-gray-700">
                  Seu nome completo
                </label>
                <input
                  id="reveal-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Digite seu nome e sobrenome"
                  autoComplete="name"
                  disabled={isLoading}
                  className="w-full rounded-xl border border-gray-200 bg-white/90 px-4 py-3 text-gray-800 outline-none transition-all focus:border-[#c8a9ee] focus:ring-2 focus:ring-[#c8a9ee]/20 disabled:opacity-60"
                />
                {error && <p className="mt-2 text-sm font-medium text-red-500">{error}</p>}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7EC8FF] via-[#c8a9ee] to-[#FFB6D9] px-6 py-4 text-lg font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-wait disabled:opacity-60"
                >
                  {isLoading ? 'Buscando seu palpite...' : 'Começar a descoberta'}
                  {!isLoading && <ArrowRight size={20} aria-hidden="true" />}
                </button>
              </form>
            </motion.div>
          )}

          {stage === 'riddle-one' && (
            <motion.div
              key="riddle-one"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              className="relative text-center"
            >
              <QuizProgress current={1} />
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#8062a5]">Primeira charada</p>
              <h2 className="mb-7 text-2xl font-extrabold text-gray-700 md:text-3xl">
                “Quanto mais tentam me descobrir, mais palpites eu ganho. Só desapareço na hora da
                revelação. O que sou?”
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <QuizButton
                  onClick={() =>
                    answerRiddle('Ela também cresce! Mas será que é a resposta? 🤔', 'riddle-two')
                  }
                >
                  A ansiedade
                </QuizButton>
                <QuizButton
                  onClick={() =>
                    answerRiddle('Acertou a charada — mas o mistério continua! ✨', 'riddle-two')
                  }
                >
                  O mistério
                </QuizButton>
              </div>
              {riddleFeedback && <Feedback text={riddleFeedback} />}
            </motion.div>
          )}

          {stage === 'riddle-two' && (
            <motion.div
              key="riddle-two"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              className="relative text-center"
            >
              <QuizProgress current={2} />
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#8062a5]">Segunda charada</p>
              <h2 className="mb-3 text-2xl font-extrabold text-gray-700 md:text-3xl">
                Desejos, formato da barriga e batimentos...
              </h2>
              <p className="mb-7 text-gray-600">
                Dizem que tudo isso dá pistas. Qual delas revela o segredo sem errar?
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <QuizButton
                  onClick={() =>
                    answerRiddle('Às vezes o coração acerta... ou será que não? 💫', 'guess')
                  }
                >
                  A intuição
                </QuizButton>
                <QuizButton
                  onClick={() =>
                    answerRiddle('Exato! Até a revelação, tudo pode enganar. 👀', 'guess')
                  }
                >
                  Nenhuma delas
                </QuizButton>
              </div>
              {riddleFeedback && <Feedback text={riddleFeedback} />}
            </motion.div>
          )}

          {stage === 'guess' && (
            <motion.div
              key="guess"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative text-center"
            >
              <QuizProgress current={3} />
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#8062a5]">Palpite final</p>
              <h2 className="mb-3 text-3xl font-extrabold text-gray-700">
                E então, {firstName}: menino ou menina?
              </h2>
              <p className="mb-7 text-gray-600">Siga o coração e escolha antes da revelação.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleGuess('menino')}
                  className="rounded-2xl border-2 border-[#7EC8FF]/40 bg-[#7EC8FF]/10 px-5 py-6 text-xl font-extrabold text-[#4da9e9] transition-all hover:-translate-y-1 hover:border-[#7EC8FF] hover:shadow-md disabled:opacity-50"
                >
                  💙 Menino
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleGuess('menina')}
                  className="rounded-2xl border-2 border-[#FFB6D9]/50 bg-[#FFB6D9]/10 px-5 py-6 text-xl font-extrabold text-[#e77eae] transition-all hover:-translate-y-1 hover:border-[#FFB6D9] hover:shadow-md disabled:opacity-50"
                >
                  💗 Menina
                </button>
              </div>
              {isSubmitting && <p className="mt-4 font-medium text-gray-500">Guardando seu palpite...</p>}
            </motion.div>
          )}

          {stage === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 170, damping: 16 }}
              className="relative text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: 'spring' }}
                className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#FFB6D9] to-[#f080b4] text-5xl shadow-lg shadow-pink-200"
              >
                🎀
              </motion.div>
              <p className="mb-2 text-sm font-extrabold uppercase tracking-[0.25em] text-[#d96c9f]">
                Nosso amor ganhou um nome
              </p>
              <h2 className="mb-3 text-4xl font-black text-[#e77eae] md:text-6xl">
                É uma menina!
              </h2>
              <p className="mb-5 text-2xl font-extrabold text-gray-700">Laura Moura Louro 💗</p>
              <div className="mx-auto mb-7 max-w-lg rounded-2xl border border-[#FFB6D9]/40 bg-[#FFB6D9]/10 p-5">
                {guessedCorrectly ? (
                  <p className="font-semibold leading-relaxed text-gray-700">
                    {firstName}, seu coração já sabia! Você acertou e já estava esperando a nossa
                    princesinha junto com a gente. Que alegria dividir esse momento com você! ✨
                  </p>
                ) : (
                  <p className="font-semibold leading-relaxed text-gray-700">
                    {firstName}, desta vez a Laura pregou uma pecinha em você! Seu palpite veio cheio
                    de carinho, e agora temos uma surpresa cor-de-rosa para celebrar juntos. 💕
                  </p>
                )}
              </div>
              <div className="mb-7 flex items-center justify-center gap-2 text-[#d96c9f]">
                <Heart size={20} fill="currentColor" aria-hidden="true" />
                <span className="font-bold">Já estamos contando os dias para conhecer você, Laura!</span>
              </div>
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-bold text-gray-600 transition-colors hover:bg-gray-50"
              >
                <RotateCcw size={17} aria-hidden="true" />
                Consultar outro palpite
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function QuizProgress({ current }: { current: number }) {
  return (
    <div className="mb-7 flex justify-center gap-2" aria-label={`Etapa ${current} de 3`}>
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`h-2 rounded-full transition-all ${step <= current ? 'w-9 bg-[#c8a9ee]' : 'w-5 bg-gray-200'}`}
        />
      ))}
    </div>
  );
}

function QuizButton({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-2xl border-2 border-gray-100 bg-white px-5 py-5 text-lg font-extrabold text-gray-600 shadow-sm transition-all hover:-translate-y-1 hover:border-[#c8a9ee]/60 hover:bg-[#c8a9ee]/5 hover:shadow-md"
    >
      {children}
    </button>
  );
}

function Feedback({ text }: { text: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-5 font-bold text-[#8062a5]"
      aria-live="polite"
    >
      {text}
    </motion.p>
  );
}
