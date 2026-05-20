"use client";

import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { cn } from "@/lib/utils";

export type CardStackItem = {
  id: string;
};

type CardStackProps<T extends CardStackItem> = {
  items: T[];
  renderCard: (item: T, state: CardRenderState) => ReactNode;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
  ariaLabel?: string;
};

export type CardRenderState = {
  active: boolean;
  offset: number;
  index: number;
};

type LayoutMode = "mobile" | "tablet" | "desktop";

const stackSpring = {
  type: "spring",
  stiffness: 170,
  damping: 24,
  mass: 0.8,
} as const;

const layoutByMode: Record<
  LayoutMode,
  {
    maxVisible: number;
    spread: number;
    rotate: number;
    y: number;
    z: number;
    scale: number;
    stageHeight: string;
    cardWidth: string;
  }
> = {
  mobile: {
    maxVisible: 1,
    spread: 0,
    rotate: 0,
    y: 0,
    z: 0,
    scale: 0.04,
    stageHeight: "420px",
    cardWidth: "min(94vw, 520px)",
  },

  tablet: {
    maxVisible: 3,
    spread: 170,
    rotate: 5,
    y: 14,
    z: 70,
    scale: 0.05,
    stageHeight: "500px",
    cardWidth: "520px",
  },

  desktop: {
    maxVisible: 5,
    spread: 235,
    rotate: 6,
    y: 20,
    z: 90,
    scale: 0.06,
    stageHeight: "560px",
    cardWidth: "620px",
  },
};

function useLayoutMode() {
  const [mode, setMode] = useState<LayoutMode>("desktop");

  useEffect(() => {
    const updateMode = () => {
      if (window.innerWidth < 768) {
        setMode("mobile");
        return;
      }

      if (window.innerWidth < 1180) {
        setMode("tablet");
        return;
      }

      setMode("desktop");
    };

    updateMode();

    window.addEventListener("resize", updateMode);

    return () => window.removeEventListener("resize", updateMode);
  }, []);

  return mode;
}

function getOffset(index: number, activeIndex: number, length: number) {
  const rawOffset = index - activeIndex;

  return rawOffset > length / 2
    ? rawOffset - length
    : rawOffset < -length / 2
      ? rawOffset + length
      : rawOffset;
}

export function CardStack<T extends CardStackItem>({
  items,
  renderCard,
  autoplay = true,
  autoplayDelay = 4500,
  className,
  ariaLabel = "Card stack",
}: CardStackProps<T>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const reducedMotion = useReducedMotion();
  const mode = useLayoutMode();
  const layout = layoutByMode[mode];

  const clampIndex = useCallback(
    (index: number) => (index + items.length) % items.length,
    [items.length]
  );

  const move = useCallback(
    (direction: number) => {
      setActiveIndex((current) => clampIndex(current + direction));
    },
    [clampIndex]
  );

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(clampIndex(index));
    },
    [clampIndex]
  );

  useEffect(() => {
    if (!autoplay || paused || reducedMotion || items.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      move(1);
    }, autoplayDelay);

    return () => window.clearInterval(timer);
  }, [autoplay, autoplayDelay, items.length, move, paused, reducedMotion]);

  const visibleItems = useMemo(
    () =>
      items
        .map((item, index) => ({
          item,
          index,
          offset: getOffset(index, activeIndex, items.length),
        }))
        .filter(
          ({ offset }) =>
            Math.abs(offset) <= Math.floor(layout.maxVisible / 2)
        ),
    [activeIndex, items, layout.maxVisible]
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <div className={cn("relative overflow-visible md:overflow-hidden", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="region"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        onKeyDown={handleKeyDown}
        className="product-stack-stage relative mx-auto w-full max-w-[1500px] outline-none"
        style={{
          height: layout.stageHeight,
          perspective:
            mode === "desktop"
              ? 1800
              : mode === "tablet"
                ? 1200
                : 800,
        }}
      >
        <AnimatePresence initial={false}>
          {visibleItems.map(({ item, index, offset }) => {
            const active = offset === 0;
            const absOffset = Math.abs(offset);
            const sign = Math.sign(offset);
            const zIndex = 50 - absOffset;

            return (
              <motion.div
                key={item.id}
                className={cn(
                  "absolute left-1/2 top-1/2 origin-center will-change-transform",
                  active
                    ? "pointer-events-auto"
                    : "pointer-events-none md:pointer-events-auto"
                )}
                style={{
                  width: layout.cardWidth,
                  zIndex,
                }}
                initial={false}
                animate={{
                  x: `calc(-50% + ${offset * layout.spread}px)`,
                  y: `calc(-50% + ${active ? -8 : absOffset * layout.y}px)`,
                  rotateY: active ? 0 : sign * -14,
                  rotateZ: active ? 0 : sign * layout.rotate,
                  scale: active ? 1 : 1 - absOffset * layout.scale,
                  opacity:
                    mode === "mobile"
                      ? active
                        ? 1
                        : 0
                      : active
                        ? 1
                        : 0.76,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
                transition={reducedMotion ? { duration: 0 } : stackSpring}
                drag={active ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80 || info.velocity.x < -520) {
                    move(1);
                  }

                  if (info.offset.x > 80 || info.velocity.x > 520) {
                    move(-1);
                  }
                }}
                onClick={() => {
                  if (!active) {
                    goTo(index);
                  }
                }}
                whileHover={
                  active && !reducedMotion
                    ? {
                      y: "calc(-50% - 12px)",
                    }
                    : undefined
                }
              >
                <div
                  style={{
                    transform: active
                      ? "translateZ(80px)"
                      : `translateZ(${-absOffset * layout.z}px)`,
                  }}
                >
                  {renderCard(item, { active, offset, index })}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-2 top-1/2 z-[80] flex -translate-y-1/2 items-center justify-between md:inset-x-0 md:top-auto md:bottom-5 md:translate-y-0 md:justify-center md:gap-3">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => move(-1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/80 text-lg text-black shadow-xl backdrop-blur-xl transition hover:scale-105 hover:bg-royal hover:text-white dark:bg-white/10 dark:text-white md:h-11 md:w-11"
        >
          <FiChevronLeft />
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-current={index === activeIndex}
              onClick={() => goTo(index)}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                index === activeIndex
                  ? "w-8 bg-royal"
                  : "w-2.5 bg-black/25 dark:bg-white/30"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next"
          onClick={() => move(1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/80 text-lg text-black shadow-xl backdrop-blur-xl transition hover:scale-105 hover:bg-royal hover:text-white dark:bg-white/10 dark:text-white md:h-11 md:w-11"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
