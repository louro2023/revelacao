import { Baby, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="mb-10 text-center">
      <div className="mb-4 flex justify-center text-gray-500">
        <Baby size={48} strokeWidth={1.5} />
      </div>
      <h1 className="mb-4 bg-gradient-to-r from-[#7EC8FF] via-[#c8a9ee] to-[#FFB6D9] bg-clip-text text-4xl font-extrabold text-transparent drop-shadow-sm md:text-5xl">
        O segredo vai ser revelado!
      </h1>
      <p className="mx-auto max-w-xl text-lg font-medium text-gray-600">
        Depois de tantos palpites, chegou a hora de descobrir quem está a caminho.
      </p>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-[#8062a5]">
        <Sparkles size={16} aria-hidden="true" />
        Uma brincadeira feita com carinho para você
        <Sparkles size={16} aria-hidden="true" />
      </div>
    </header>
  );
}
