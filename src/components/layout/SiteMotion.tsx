import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export function SiteMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 1024px)',
      () => {
        const lenis = new Lenis({
          duration: 0.35,
          smoothWheel: true,
          syncTouch: false,
          prevent: (node) =>
            Boolean(
              node.closest(
                '[data-lenis-prevent], [role="dialog"], [role="tablist"]',
              ),
            ),
        });
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        const updateVisibility = () =>
          document.hidden || document.body.style.overflow === 'hidden'
            ? lenis.stop()
            : lenis.start();
        const modalObserver = new MutationObserver(updateVisibility);
        modalObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ['style'],
        });
        document.addEventListener('visibilitychange', updateVisibility);
        return () => {
          modalObserver.disconnect();
          document.removeEventListener('visibilitychange', updateVisibility);
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => media.revert();
  }, []);
  useEffect(() => {
    const media = gsap.matchMedia();
    let cancelled = false;
    let frame = 0;
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils
        .toArray<HTMLElement>('main > section h2')
        .forEach((heading) =>
          gsap.fromTo(
            heading,
            { opacity: 0.85, y: 6 },
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              ease: 'power2.out',
              clearProps: 'opacity,transform',
              scrollTrigger: { trigger: heading, start: 'top 95%', once: true },
            },
          ),
        );
    });
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(document.querySelector('main')!);
    void document.fonts?.ready.then(() => {
      if (!cancelled) refresh();
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.revert();
    };
  }, [pathname]);
  return null;
}
