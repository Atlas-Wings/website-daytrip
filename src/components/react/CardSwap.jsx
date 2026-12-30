/**
 * Card Swap, from React Bits by David Haz (https://reactbits.dev, github.com/DavidHDev/react-bits).
 * Licence: MIT + Commons Clause (use in a product is fine; do not resell the component itself).
 * DayTrip changes: no GSAP (the swap is CSS transitions on a slot index, so no new dependency);
 * slot positions live in CSS variables (CardSwap.css) so phones and desktop size them in CSS;
 * photo cards only; the timer runs only from 900px and never under prefers-reduced-motion (a
 * static stack instead); pauses on hover and while the tab is hidden; decorative to assistive tech
 * apart from the first photo's alt.
 */
import { useEffect, useRef, useState } from "react";
import "./CardSwap.css";

const DROP_MS = 650; // front card falls away, then returns to the back

export default function CardSwap({ cards = [], delay = 5000, pauseOnHover = true }) {
  const n = cards.length;
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [dropping, setDropping] = useState(null);
  const paused = useRef(false);
  const orderRef = useRef(order);
  orderRef.current = order;

  useEffect(() => {
    if (n < 2) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 900px)");
    let timer = 0;
    let settle = 0;

    const swap = () => {
      if (paused.current || document.hidden) return;
      setDropping(orderRef.current[0]);
      settle = window.setTimeout(() => {
        setOrder((cur) => [...cur.slice(1), cur[0]]);
        setDropping(null);
      }, DROP_MS);
    };

    const sync = () => {
      window.clearInterval(timer);
      if (!still.matches && wide.matches) timer = window.setInterval(swap, delay);
    };

    sync();
    still.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(settle);
      still.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
    };
  }, [n, delay]);

  const hover = pauseOnHover
    ? {
        onMouseEnter: () => (paused.current = true),
        onMouseLeave: () => (paused.current = false),
      }
    : {};

  return (
    <div className="cs" style={{ "--n": n }} {...hover}>
      {cards.map((card, i) => {
        const slot = order.indexOf(i);
        return (
          <div
            key={card.src}
            className={`cs__card${dropping === i ? " is-dropping" : ""}`}
            style={{ "--i": slot }}
            aria-hidden={i === 0 ? undefined : "true"}
          >
            {card.ready ? (
              <img src={card.src} width={card.width} height={card.height} alt={i === 0 ? card.alt : ""} loading="lazy" decoding="async" />
            ) : (
              <span className="cs__ph" role={i === 0 && card.alt ? "img" : undefined} aria-label={i === 0 ? card.alt || undefined : undefined}>
                {card.label && <span className="cs__ph-label" aria-hidden="true">
                  {card.label}
                </span>}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
