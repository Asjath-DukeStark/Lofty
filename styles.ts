const button = 'inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-4 rounded-full text-base font-semibold transition duration-200 active:scale-95 disabled:opacity-40 disabled:pointer-events-none';

export const BUTTON = {
  dark: `${button} bg-[#2d1b10] text-white hover:bg-[#4a2f1e]`,
  light: `${button} bg-white text-[#2d1b10] hover:bg-[#ffe7a8]`,
  outline: `${button} border border-[#2d1b10] text-[#2d1b10] hover:bg-[#2d1b10] hover:text-white`,
  outlineLight: `${button} border border-white/70 text-white hover:bg-white hover:text-[#2d1b10]`,
};

export const HEADING = 'font-medium text-[clamp(2.5rem,6vw,5.2rem)] leading-[1.04] tracking-[-0.03em]';
export const PAGE = 'max-w-7xl mx-auto px-6 md:px-12';
export const FIELD = 'w-full rounded-2xl border border-[#2d1b10]/25 bg-white px-5 py-4 text-base text-[#2d1b10] placeholder:text-[#5c4a3e]/70 outline-none focus:border-[#2d1b10] focus:ring-1 focus:ring-[#2d1b10]';
