import {useEffect, useRef, useState} from 'react';
import {ResilientImage} from './ResilientImage';

const ROW_ONE_ITEMS = [
  {src: '/assets/aistudio/image_27d2ed41.png', alt: 'NodeLeaf orbital book showcase'},
  {src: '/src/assets/images/kisan-setu.webp', alt: 'Kisan Setu agritech platform preview'},
  {src: '/src/assets/images/mini-google.webp', alt: 'Mini Google 1998 search comparison'},
  {src: '/src/assets/images/rishihood-university.png', alt: 'Newton School of Technology at Rishihood University'},
  {src: '/src/assets/images/ai-solutions-builder.jpg', alt: 'Certified AI Solutions Builder credential'},
  {src: '/src/assets/images/nodeleaf.webp', alt: 'NodeLeaf reading journey interface'},
];

const ROW_TWO_ITEMS = [
  {src: '/src/assets/images/mini-google.webp', alt: 'PageRank random-surfer simulation'},
  {src: '/src/assets/images/ai-tools-workshop.jpg', alt: 'AI Tools & ChatGPT Workshop verification'},
  {src: '/src/assets/images/gangadhar-academy.png', alt: 'Belda Gangadhar Academy'},
  {src: '/src/assets/images/brainstorm-participation.jpg', alt: 'XLRI Brainstorm 5.0 participation'},
  {src: '/src/assets/images/kisan-setu.webp', alt: 'Kisan Setu market intelligence'},
  {src: '/assets/aistudio/image_27d2ed41.png', alt: 'NodeLeaf reading shelf preview'},
];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateOffset = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', updateOffset, {passive: true});

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  const tripledRowOne = [...ROW_ONE_ITEMS, ...ROW_ONE_ITEMS, ...ROW_ONE_ITEMS];
  const tripledRowTwo = [...ROW_TWO_ITEMS, ...ROW_TWO_ITEMS, ...ROW_TWO_ITEMS];

  return (
    <section
      ref={sectionRef}
      aria-label="Visual work reel"
      className="bg-black-crimson-mix overflow-hidden border-b border-white/15 py-12 sm:py-16 md:py-20"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex w-max gap-3"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {tripledRowOne.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="h-[190px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[#991B1B]/45 bg-[#17090B] sm:h-[230px] sm:w-[360px] md:h-[270px] md:w-[420px]"
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                loading="lazy"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div
          className="flex w-max gap-3"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {tripledRowTwo.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="h-[190px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[#991B1B]/45 bg-[#17090B] sm:h-[230px] sm:w-[360px] md:h-[270px] md:w-[420px]"
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                loading="lazy"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
