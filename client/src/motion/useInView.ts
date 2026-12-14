import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/** How far up from the viewport's bottom edge an element must come to reveal (§6.2). */
const ENTRY_MARGIN = 0.18;

/** The page is scrolled as far as it goes (allow a sub-pixel rounding slack). */
function atDocumentBottom(): boolean {
  const doc = document.documentElement;
  return window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
}

/**
 * Fires once at 18% viewport entry (§6.2). Reveals never replay on scroll-back
 * — replaying makes a page feel restless.
 *
 * The 18% bottom inset is what makes a reveal feel deliberate rather than
 * triggered the instant a sliver appears. It has one failure mode: an element
 * sitting inside the final 18% of the *document* can never rise above that
 * line, because there is nothing left to scroll. The observer then never
 * fires and the element stays at opacity 0 forever.
 *
 * That is not hypothetical — it was happening to the footer's legal row in
 * production, which is the last block on every page. The privacy, terms and
 * cookie links and the required "Not affiliated with or endorsed by
 * Amazon.com, Inc." disclaimer were in the markup but invisible to anyone
 * reading the page.
 *
 * So a second condition stands in for the first: once the page is scrolled to
 * its end, the reader has reached whatever is down there, and it reveals. The
 * scroll listener exists only until that happens.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(immediate = false) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(reduced || immediate);

  useEffect(() => {
    if (reduced || immediate) { setInView(true); return; }
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return; }

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setInView(true);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) reveal();
    }, { threshold: 0, rootMargin: `0px 0px -${ENTRY_MARGIN * 100}% 0px` });
    io.observe(el);

    // The bottom-of-document fallback. Only reveals what is actually on screen,
    // so reaching the end of a long page does not light up everything below it.
    const onScroll = () => {
      if (!atDocumentBottom()) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) reveal();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, immediate]);

  return { ref, inView } as const;
}
