import { Fragment, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValueEvent,
  useMotionTemplate,
  useReducedMotion,
  useInView,
} from "motion/react";
import { cn } from "../../lib/cn";
import { Media } from "../kit/Media";
import { useEagerImagesNear } from "../../lib/kitMotion";
const EASE = [0.25, 1, 0.5, 1];
const EASE_IN_OUT = [0.75, 0, 0.25, 1];
const pexels = (e) =>
  `https://images.pexels.com/photos/${e}/pexels-photo-${e}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
const clamp01 = (e) => Math.min(1, Math.max(0, e));
const OVERLAP_IN = 0.55;
const OVERLAP_OUT = 0.15;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const StageMedia = ({ item }) => (
  <>
    {item.imageSrc && (
      <Media
        src={item.imageSrc}
        alt={item.imageAlt ?? ``}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    )}
    <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
  </>
);
const useStageLife = (e, t, n) => {
  const r = t === 0 ? 0 : t - OVERLAP_IN;
  const i = t === n - 1 ? n : t + 1 - OVERLAP_OUT;
  const o = useTransform(e, (e) => clamp01((e * n - r) / (i - r)));
  return {
    life: o,
    y: useTransform(o, (e) => `${3 - 6 * e}%`),
  };
};
const FirstStage = ({ item, entry, progress, count, reduce }) => {
  const insetTop = useTransform(entry, (e) => 38 - 83 * clamp01(e));
  const insetSide = useTransform(entry, (e) => 24 - 69 * clamp01(e));
  const clipPath = useMotionTemplate`inset(${insetTop}% ${insetSide}% 0% ${insetSide}% round 9999px 9999px 0px 0px)`;
  const { life, y: f } = useStageLife(progress, 0, count);
  const scale = useTransform(
    [entry, life],
    ([e, t]) => 1.32 - 0.14 * clamp01(e) - 0.1 * t,
  );
  return (
    <motion.div
      style={
        reduce
          ? undefined
          : {
              clipPath: clipPath,
            }
      }
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={
          reduce
            ? undefined
            : {
                scale: scale,
                y: f,
              }
        }
        className="absolute inset-0"
      >
        <StageMedia item={item} />
      </motion.div>
    </motion.div>
  );
};
const NextStage = ({ item, index, count, progress, reduce }) => {
  const reveal = useTransform(progress, (e) =>
    easeInOut(
      clamp01((e * count - (index - OVERLAP_IN)) / (OVERLAP_IN - OVERLAP_OUT)),
    ),
  );
  const outerY = useTransform(reveal, (e) => `${100 - 100 * e}%`);
  const innerY = useTransform(reveal, (e) => `${-100 + 100 * e}%`);
  const { life, y: d } = useStageLife(progress, index, count);
  const scale = useTransform(life, (e) => 1.18 - 0.1 * e);
  return reduce ? null : (
    <motion.div
      style={{
        y: outerY,
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{
          y: innerY,
        }}
        className="absolute inset-0"
      >
        <motion.div
          style={{
            scale: scale,
            y: d,
          }}
          className="absolute inset-0"
        >
          <StageMedia item={item} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
const StageText = ({ index, count, progress, reduce, children }) => {
  const y = useTransform(progress, (n) => `${(n * count - index) * -10}svh`);
  return (
    <motion.div
      style={
        reduce
          ? undefined
          : {
              y: y,
            }
      }
      className="flex flex-col items-center"
    >
      {children}
    </motion.div>
  );
};
const ProcessRouteLine = ({
  aside = `From Sitges`,
  items = [
    {
      title: `The beach`,
      description: `2 min`,
      imageSrc: pexels(1032650),
      imageAlt: `The sun setting over a sandy beach`,
    },
    {
      title: `The old town`,
      description: `5 min`,
      imageSrc: pexels(3445683),
      imageAlt: `White facade with blue wooden shutters`,
    },
    {
      title: `The airport`,
      description: `25 min`,
      imageSrc: pexels(358319),
      imageAlt: `A plane coming in to land`,
    },
    {
      title: `Barcelona`,
      description: `35 min`,
      imageSrc: pexels(1388030),
      imageAlt: `Barcelona rooftops at sunset`,
    },
  ],
  ariaLabel,
  className,
}) => {
  const reduceMotion = useReducedMotion() ?? false;
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const stageInView = useInView(stageRef, {
    once: true,
    amount: 0.5,
  });
  const count = Math.max(items.length, 1);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [`start start`, `end end`],
  });
  const { scrollYProgress: entryProgress } = useScroll({
    target: trackRef,
    offset: [`start end`, `start start`],
  });
  useEagerImagesNear(trackRef, `200%`);
  useMotionValueEvent(scrollYProgress, `change`, (e) => {
    const t = Math.min(count - 1, Math.max(0, Math.floor(e * count + 0.35)));
    setActiveIndex((e) => (e === t ? e : t));
  });
  const activeItem = items[Math.min(activeIndex, items.length - 1)];
  const titleWords = (activeItem?.title ?? ``).split(` `);
  const wordVariants = (e) => ({
    enter: {
      y: `105%`,
    },
    show: {
      y: `0%`,
      transition: {
        duration: reduceMotion ? 0 : 0.8,
        ease: EASE,
        delay: reduceMotion ? 0 : e,
      },
    },
    leave: {
      y: `-105%`,
      transition: {
        duration: reduceMotion ? 0 : 0.4,
        ease: EASE_IN_OUT,
      },
    },
  });
  return (
    <section
      aria-label={ariaLabel ?? aside ?? `Getting here`}
      className={cn(`relative bg-background text-white`, className)}
    >
      <div
        ref={trackRef}
        style={{
          height: `${100 + count * 125}svh`,
        }}
        className="relative"
      >
        <div
          ref={stageRef}
          className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-[var(--gutter)] text-center"
        >
          {items[0] && (
            <FirstStage
              item={items[0]}
              entry={entryProgress}
              progress={scrollYProgress}
              count={count}
              reduce={reduceMotion}
            />
          )}
          {items.slice(1).map((e, t) => (
            <NextStage
              item={e}
              index={t + 1}
              count={count}
              progress={scrollYProgress}
              reduce={reduceMotion}
              key={t}
            />
          ))}
          {reduceMotion && activeItem && activeItem !== items[0] && (
            <div className="absolute inset-0">
              <StageMedia item={activeItem} />
            </div>
          )}
          {aside && (
            <p className="absolute left-1/2 top-[18svh] -translate-x-1/2 whitespace-nowrap text-[length:var(--text-label)] font-semibold uppercase tracking-[0.6em]">
              {aside}
            </p>
          )}
          <div className="relative flex min-h-[1.2em] w-full flex-col items-center text-[length:var(--text-display)] leading-[var(--heading-leading)]">
            <AnimatePresence mode="wait" initial={false}>
              {stageInView && activeItem && (
                <motion.div
                  initial="enter"
                  animate="show"
                  exit="leave"
                  className="flex flex-col items-center"
                  key={activeIndex}
                >
                  <StageText
                    index={activeIndex}
                    count={count}
                    progress={scrollYProgress}
                    reduce={reduceMotion}
                  >
                    <h2
                      aria-label={activeItem.title}
                      className="text-balance uppercase"
                    >
                      {titleWords.map((e, t) => (
                        <Fragment key={t}>
                          <div
                            aria-hidden="true"
                            className="inline-block overflow-hidden pb-[0.06em] align-top"
                          >
                            <motion.div
                              variants={wordVariants(t * 0.08)}
                              className="inline-block"
                            >
                              {e}
                            </motion.div>
                          </div>
                          {t < titleWords.length - 1 && ` `}
                        </Fragment>
                      ))}
                    </h2>
                    {activeItem.description && (
                      <div className="mt-[clamp(1.25rem,3svh,2rem)] overflow-hidden">
                        <motion.p
                          variants={wordVariants(
                            0.2 + titleWords.length * 0.08,
                          )}
                          className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]"
                        >
                          {activeItem.description}
                        </motion.p>
                      </div>
                    )}
                  </StageText>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ProcessRouteLine;
