import { motion } from 'motion/react';

const diaperImage = new URL('../../assets/diaper-fun.png', import.meta.url).href;
const pixQrCode = new URL('../../assets/pix-qrcode.png', import.meta.url).href;

export default function DiaperSupport() {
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
              bebê sequinho e os futuros papais um pouco menos apertados.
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
      </div>
    </motion.aside>
  );
}
