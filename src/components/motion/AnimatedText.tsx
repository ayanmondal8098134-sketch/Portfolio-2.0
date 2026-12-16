import {useRef} from 'react';
import {type MotionValue, motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({char, progress, range}: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{opacity}} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({text, className = ''}: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wordIdx) => {
        const wordStart = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const globalIndex = wordStart + charIdx;
              const start = globalIndex / totalChars;
              const end = Math.min(1, (globalIndex + 1) / totalChars);

              return (
                <AnimatedChar
                  key={`${char}-${globalIndex}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        );
      })}
    </p>
  );
}
