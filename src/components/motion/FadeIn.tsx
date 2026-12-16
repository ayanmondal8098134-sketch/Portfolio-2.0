import {type ReactNode, useMemo} from 'react';
import {motion, useReducedMotion} from 'framer-motion';

type SupportedTag = 'div' | 'section' | 'header' | 'article' | 'p' | 'h1' | 'h2' | 'h3' | 'li';

interface FadeInProps {
  children: ReactNode;
  as?: SupportedTag;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
}: FadeInProps) {
  const prefersReduced = useReducedMotion();

  const MotionComponent = useMemo(() => motion.create(as), [as]);

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionComponent
      initial={{opacity: 0, x, y}}
      whileInView={{opacity: 1, x: 0, y: 0}}
      viewport={{once: true, margin: '50px', amount: 0}}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
