import {motion, useReducedMotion} from 'motion/react';

interface MathSymbolsFieldProps {
  variant?: 'hero' | 'forest';
}

const SYMBOLS = [
  {char: '∑', top: '12%', left: '6%', size: 'text-2xl', delay: 0, duration: 8},
  {char: 'π', top: '24%', left: '88%', size: 'text-xl', delay: 1.2, duration: 9},
  {char: '△', top: '68%', left: '8%', size: 'text-xl', delay: 0.6, duration: 7.5},
  {char: '÷', top: '78%', left: '84%', size: 'text-2xl', delay: 1.8, duration: 8.5},
  {char: '√', top: '44%', left: '92%', size: 'text-lg', delay: 0.9, duration: 9.5},
  {char: '∠', top: '14%', left: '54%', size: 'text-lg', delay: 2.1, duration: 10},
];

export function MathSymbolsField({variant = 'hero'}: MathSymbolsFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const colorClass =
    variant === 'forest'
      ? 'text-[#FAF8F1]/14'
      : 'text-[#244D40]/14';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {SYMBOLS.map((item, idx) => (
        <motion.span
          key={`${item.char}-${idx}`}
          style={{top: item.top, left: item.left}}
          className={`absolute font-serif ${item.size} ${colorClass}`}
          initial={false}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -8, 0, 6, 0],
                  opacity: [0.65, 1, 0.75, 0.95, 0.65],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {item.char}
        </motion.span>
      ))}
    </div>
  );
}
