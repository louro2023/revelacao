import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';

const diaperImage = new URL('../../assets/diaper-fun.png', import.meta.url).href;
const pixQrCode = new URL('../../assets/pix-qrcode.png', import.meta.url).href;
const pixCopyAndPaste =
  '00020126580014BR.GOV.BCB.PIX01365da4437a-2c51-4a10-b24d-6f7d25a9f3095204000053039865802BR5901N6001C62070503***6304734C';

export default function DiaperSupport() {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopyPix = async () => {
    await navigator.clipboard.writeText(pixCopyAndPaste);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2500);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-3xl mx-4 md:mx-auto mb-12"
      aria-labelledby="diaper-support-title"
    >
      <div className="relative overflow-hidden rounded-3xl border border-gray-200/70 bg-white/70 px-5 py-6 shadow-sm backdrop-blur-sm md:px-8">
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7EC8FF] via-[#c8a9ee] to-[#FFB6D9]"
          aria-hidden="true"
        />

        <div className="grid items-center gap-6 sm:grid-cols-[120px_1fr] md:grid-cols-[150px_1fr_190px]">
          <img
            src={diaperImage}
            alt="Ilustração divertida de uma fralda com um cocô sorridente"
            className="mx-auto w-28 drop-shadow-sm md:w-36"
          />

          <div className="text-center sm:text-left">
            <span className="mb-2 inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-500">
              Fraldinha solidária
            </span>
            <h2 id="diaper-support-title" className="mb-2 text-2xl font-extrabold text-gray-700">
              Evite uma cagada! 💩
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
              Ajude comprando fraldas no Pix. Qualquer valor já ajuda a manter o
              bebê sequinho e os futuros papais mais felizes.
            </p>
          </div>

          <div className="mx-auto flex flex-col items-center">
            <div className="rounded-2xl bg-gradient-to-br from-[#7EC8FF] via-[#c8a9ee] to-[#FFB6D9] p-1.5 shadow-md">
              <div className="rounded-xl bg-white p-2">
                <img
                  src={pixQrCode}
                  alt="QR Code Pix para ajudar com fraldas"
                  className="h-36 w-36 sm:h-40 sm:w-40"
                />
              </div>
            </div>
            <span className="mt-2 text-xs font-semibold text-gray-500">
              Aponte a câmera e faça sua mágica ✨
            </span>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-dashed border-[#c8a9ee]/60 bg-white/70 p-4 text-center">
          <p className="mb-3 text-sm font-semibold text-gray-600">
            Prefere o copia e cola? Sem cagada: é só tocar e copiar. 👇
          </p>
          <button
            type="button"
            onClick={handleCopyPix}
            className="mx-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7EC8FF] to-[#FFB6D9] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md active:scale-95"
            aria-label="Copiar Pix copia e cola"
          >
            {hasCopied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            Pix copia e cola
          </button>
          <p
            className={`mt-3 text-sm font-bold text-emerald-600 transition-opacity ${
              hasCopied ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-live="polite"
          >
            Pix copia e cola copiado! Agora é só abrir o banco 🎉
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
