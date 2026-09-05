import { useRef, useState, type UIEvent } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useDishCarousel<T extends HTMLElement>() {
  const railRef = useRef<T>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const onScroll = (event: UIEvent<T>) => {
    const rail = event.currentTarget;
    const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    const distances = Array.from(rail.children, (slide) => {
      const bounds = slide.getBoundingClientRect();
      return Math.abs(bounds.left + bounds.width / 2 - center);
    });
    setCurrentIndex(distances.indexOf(Math.min(...distances)));
  };

  const goTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const slide = rail.children[Math.max(0, Math.min(index, rail.children.length - 1))];
    if (!slide) return;
    rail.scrollTo({
      left: rail.scrollLeft + slide.getBoundingClientRect().left - rail.getBoundingClientRect().left,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  };

  return { railRef, currentIndex, onScroll, goTo };
}
