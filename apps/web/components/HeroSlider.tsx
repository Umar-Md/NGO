"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";

const slides = [
  {
    label: "Awareness & dignity",
    line: "Human Rights.",
    lead: "Real ",
    accent: "Support.",
    action: "Get free guidance",
    href: "/get-help",
    secondary: "Discover our mission",
    secondaryHref: "/about",
    image: "/images/hero-community-awareness.jpg",
    alt: "Illustrative photo of women attending a community education session in a rural Indian classroom",
    position: "center 45%",
    focus: "Human rights awareness & education",
    credit: "Soumayan Biswas",
    source:
      "https://www.pexels.com/photo/inclusive-education-in-rural-indian-classroom-35552523/",
  },
  {
    label: "Education & opportunity",
    line: "Know Your",
    lead: "",
    accent: "Rights.",
    action: "Know your rights",
    href: "/resources",
    secondary: "Explore our work",
    secondaryHref: "/programs/objective-1",
    image: "/images/hero-education.jpg",
    alt: "Illustrative photo of two children reading together in a classroom in Gurugram, India",
    position: "center 48%",
    focus: "Education, literacy & equal opportunity",
    credit: "school projects",
    source:
      "https://www.pexels.com/photo/two-children-reading-in-a-classroom-18650478/",
  },
  {
    label: "Community & inclusion",
    line: "Stand With",
    lead: "",
    accent: "Communities.",
    action: "Become a member",
    href: "/membership",
    secondary: "Make a contribution",
    secondaryHref: "#donate",
    image: "/images/hero-community-support.jpg",
    alt: "Illustrative photo of women and a child at a rural community gathering in India",
    position: "center 54%",
    focus: "Community welfare & social inclusion",
    credit: "Vijay Krishnawat",
    source:
      "https://www.pexels.com/photo/rural-community-gathering-in-indian-village-36739282/",
  },
] as const;
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSlider() {
  const region = useRef<HTMLElement>(null);
  const inView = useInView(region, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const pointerX = useMotionValue(0),
    pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 55, damping: 24 });
  const y = useSpring(pointerY, { stiffness: 55, damping: 24 });
  const rotating = playing && !reduced && !focused && visible && inView;
  const slide = slides[active];

  useEffect(() => {
    setMounted(true);
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % slides.length),
      5000,
    );
    return () => window.clearTimeout(timer);
  }, [active, rotating]);

  function select(index: number) {
    setActive((index + slides.length) % slides.length);
  }
  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={region}
        className="mission-hero [--hero-ink:#fffdf9]! [--hero-red:#ff8b59]! h-180! min-h-180! [background:var(--navy-dark)]! text-[#fffdf9]! [&::before]:[content:'']! [&::before]:absolute! [&::before]:-z-3! [&::before]:w-150! [&::before]:h-150! [&::before]:right-[-220px]! [&::before]:top-[-250px]! [&::before]:[border:1px_solid_#de511c70]! [&::before]:rounded-[50%]! [&::before]:shadow-[0_0_0_85px_#de511c09,_0_0_0_170px_#de511c06]! max-[768px]:h-235! max-[768px]:min-h-235!"
        role="region"
        aria-roledescription="carousel"
        aria-label="People's Voice: dignity, education and community"
        onMouseLeave={resetPointer}
        onMouseMove={(event) => {
          if (reduced) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          pointerX.set(
            (event.clientX - bounds.left - bounds.width / 2) * 0.012,
          );
          pointerY.set(
            (event.clientY - bounds.top - bounds.height / 2) * 0.012,
          );
        }}
        onFocusCapture={(event) =>
          setFocused(event.target.matches(":focus-visible"))
        }
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onTouchEnd={(event) => {
          if (!touchStart.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - touchStart.current.x,
            dy = touch.clientY - touchStart.current.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy))
            select(active + (dx < 0 ? 1 : -1));
          touchStart.current = null;
        }}
      >
        <div
          className="mission-hero-grid [background-image:linear-gradient(#ffffff06_1px,_transparent_1px),_linear-gradient(90deg,_#ffffff06_1px,_transparent_1px)]! [background-size:80px_80px]! [mask-image:linear-gradient(90deg,_#000,_transparent_80%)]!"
          aria-hidden="true"
        />
        <motion.div
          className="mission-hero-photographs [inset:58px_5%_116px_60%]! overflow-hidden! rounded-[220px_220px_16px_16px]! [background:var(--navy)]! shadow-[16px_16px_0_#de511c,_0_0_0_1px_#ffffff25]! min-[1600px]:right-[max(5%,_calc((100vw_-_1280px)_/_2))]! max-[1051px]:left-[62%]! max-[1051px]:right-[4%]! max-[768px]:[inset:420px_38px_143px]! max-[768px]:rounded-[160px_160px_10px_10px]! max-[768px]:shadow-[10px_10px_0_var(--orange)]!"
          style={{ x, y }}
          aria-hidden="true"
        >
          {slides.map((item, index) => (
            <motion.div
              className="mission-hero-photo [&_img]:[filter:saturate(0.8)_contrast(1.04)]!"
              key={item.image}
              initial={false}
              animate={{
                opacity: active === index ? 1 : 0,
                scale: active === index && rotating ? 1.045 : 1,
              }}
              transition={{
                opacity: { duration: reduced ? 0 : 1.1 },
                scale: { duration: reduced ? 0 : 9, ease: "linear" },
              }}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="100vw"
                priority={index === 0}
                style={{ objectPosition: item.position }}
              />
            </motion.div>
          ))}
        </motion.div>
        <div
          className="mission-hero-wash [inset:58px_5%_116px_60%]! rounded-[220px_220px_16px_16px]! [background:linear-gradient(0deg,_#111a3a80,_transparent_60%)]! min-[1600px]:right-[max(5%,_calc((100vw_-_1280px)_/_2))]! max-[1051px]:left-[62%]! max-[1051px]:right-[4%]! max-[768px]:[inset:420px_38px_143px]! max-[768px]:rounded-[160px_160px_10px_10px]!"
          aria-hidden="true"
        />
        <svg
          className="mission-hero-orbits text-[#ffb99d]! opacity-[0.3]!"
          viewBox="0 0 1440 740"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M-80 470C100 150 445 195 900 420S1560 710 1500 330"
            stroke="currentColor"
            strokeWidth="0.65"
            initial={false}
            animate={{ pathLength: mounted ? 1 : 0 }}
            transition={{
              duration: reduced ? 0 : 2.4,
              ease,
              delay: reduced ? 0 : 0.3,
            }}
          />
          <motion.ellipse
            cx="730"
            cy="450"
            rx="610"
            ry="123"
            stroke="currentColor"
            strokeWidth="0.55"
            transform="rotate(-13 730 450)"
            initial={false}
            animate={{ pathLength: mounted ? 1 : 0 }}
            transition={{
              duration: reduced ? 0 : 2.8,
              ease,
              delay: reduced ? 0 : 0.5,
            }}
          />
          <path
            d="M84 80V155M46 118H122M1355 95V167M1319 131H1391M720 507V565M691 536H749"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </svg>
        <div
          className="mission-hero-star mission-hero-star-left text-[#ff8b59]! text-[40px]! top-[auto]! left-[55%]! bottom-39.5!"
          aria-hidden="true"
        >
          &#10022;
        </div>
        <div
          className="mission-hero-star mission-hero-star-right text-[#ff8b59]! text-[40px]! top-[auto]! right-[3%]! top-9!"
          aria-hidden="true"
        >
          &#10022;
        </div>
        <div
          className="mission-hero-side mission-hero-side-left hidden!"
          aria-hidden="true"
        >
          <span className="mission-hero-side-dot" />
          <span>
            Independent NGO
            <br />
            People. Purpose.
            <br />
            Positive change.
          </span>
        </div>
        <div
          className="mission-hero-side mission-hero-side-right top-[275px]! right-[1.2%]! border-0! p-0! [writing-mode:vertical-rl]! text-[8px]! text-[#c3cbde]! max-[1051px]:hidden!"
          aria-hidden="true"
        >
          DIGNITY
          <br />
          EQUALITY
          <br />
          JUSTICE
        </div>

        <div className="mission-hero-content w-[56%]! m-0! p-[92px_0_0_max(5vw,_calc((100vw_-_1280px)_/_2_+_24px))]! text-left! min-[1600px]:pl-[calc((100vw_-_1280px)_/_2)]! max-[1051px]:w-[59%]! max-[1051px]:pl-8! max-[768px]:w-full! max-[768px]:p-[40px_24px_0]! max-[381px]:px-5!">
          <p className="mission-hero-kicker justify-start! max-w-117.5! text-[9px]! text-[#d5dcec]! tracking-[0.15em]! mb-8! [&_>_i]:w-7! [&_>_i]:[background:var(--orange)]! [&_>_i]:h-0.5! [&_>_i:last-child]:hidden! max-[768px]:text-[8px]! max-[768px]:tracking-[0.07em]! max-[768px]:mb-6! max-[768px]:gap-[9px]! max-[768px]:[&_>_i]:w-4.5!">
            <i aria-hidden="true" />
            People&apos;s Voice Human Rights Organization
            <i aria-hidden="true" />
          </p>
          <div
            className="mission-hero-message min-h-[203px]! max-[768px]:min-h-25!"
            aria-live={rotating ? "off" : "polite"}
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                role="group"
                aria-roledescription="slide"
                aria-label={`${active + 1} of ${slides.length}: ${slide.label}`}
                initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -14 }}
                transition={{ duration: reduced ? 0 : 0.45, ease }}
              >
                <h1 className="mission-hero-title text-[clamp(60px,_6.1vw,_96px)]! leading-[1.01]! font-[600]! tracking-[-0.065em]! [&_em]:[font-family:Georgia,_serif]! [&_em]:font-[400]! [&_em]:italic! max-[1051px]:text-[65px]! max-[768px]:text-[clamp(43px,_10.8vw,_79px)]! max-[768px]:leading-[1]! max-[381px]:text-[10.5vw]!">
                  <span>{slide.line}</span>
                  <span>
                    {slide.lead}
                    <em>{slide.accent}</em>
                  </span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mission-hero-description w-[min(430px,_90%)]! m-[26px_0_0]! text-[#c3cbde]! text-[14px]! min-h-22.5! [&_strong]:text-[#fffdf9]! [&_strong]:font-[500]! [&_strong]:mb-[7px]! max-[1051px]:max-w-90! max-[768px]:w-full! max-[768px]:max-w-112.5! max-[768px]:p-0! max-[768px]:text-[12px]! max-[768px]:mt-4.5! max-[768px]:min-h-22!">
            <strong>We are an independent human rights NGO in India.</strong>
            We offer free guidance on rights violations, support with
            complaints, and referrals to appropriate authorities.
          </p>
          <div className="mission-hero-actions justify-start! gap-6.5! mt-7! max-[1051px]:gap-4! max-[768px]:mt-[15px]! max-[768px]:gap-4.5!">
            <Link
              href={slide.href}
              className="mission-hero-primary [background:var(--orange-dark)]! [border:1px_solid_#f18d62]! rounded-[7px]! p-[16px_22px]! text-[13px]! [&:hover]:bg-[#94300d]! max-[768px]:p-[12px_15px]! max-[768px]:text-[11px]!"
            >
              {slide.action}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href={slide.secondaryHref}
              className="mission-hero-secondary text-[12px]! [border-bottom:1px_solid_#ffffff50]! max-[768px]:text-[11px]!"
            >
              {slide.secondary}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mission-hero-image-label left-[auto]! right-[7%]! bottom-[143px]! max-w-[32%]! bg-[#1b2850d9]! border-[#ffffff40]! rounded-[5px]! p-[10px_14px]! max-[768px]:right-12.5! max-[768px]:bottom-[163px]! max-[768px]:max-w-[calc(100%_-_100px)]! max-[768px]:p-[8px_10px]! max-[768px]:[&_>_p]:text-[7px]!">
          <span />
          <p>{slide.focus}</p>
        </div>
        <a
          className="mission-hero-scroll left-[54%]! bottom-29! bg-transparent! text-[#fffdf9]! border-[#ffffff40]! max-[768px]:hidden!"
          href="#home-helplines"
          aria-label="Explore community support below"
        >
          <ArrowDown size={18} aria-hidden="true" />
        </a>
        <div className="mission-hero-footer left-[5%]! right-[5%]! min-h-19! border-[#ffffff26]! max-[768px]:left-6! max-[768px]:right-6! max-[768px]:bottom-2.5! max-[768px]:min-h-26.5! max-[381px]:left-4! max-[381px]:right-4!">
          <div className="mission-hero-signature max-[768px]:max-w-23.5! max-[381px]:text-[7px]! max-[381px]:max-w-[75px]!">
            <span className="mission-hero-live-dot bg-[#ff8b59]! shadow-[0_0_0_4px_#de511c20]!" />
            <span>
              PEOPLE'S VOICE{" "}
              <span className="mission-hero-signature-detail text-[#c3cbde]!">
                / HUMAN RIGHTS FOR ALL
              </span>
            </span>
          </div>
          <div
            className="mission-hero-controls max-[768px]:gap-0!"
            role="group"
            aria-label="Hero slideshow controls"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                select(active + (event.key === "ArrowRight" ? 1 : -1));
              }
            }}
          >
            <button
              type="button"
              className="mission-hero-arrow border-[#ffffff35]! [&:hover]:bg-[#ffffff15]! max-[768px]:w-7.5! max-[768px]:h-8!"
              aria-label="Previous slide"
              onClick={() => select(active - 1)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            {slides.map((item, index) => (
              <button
                key={item.label}
                className="mission-hero-slide-choice text-[#c3cbde]! [&[aria-current='true']]:text-[#ffb99d]! max-[768px]:w-6.5!"
                type="button"
                aria-label={`Show slide ${index + 1}: ${item.label}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => select(index)}
              >
                <span>0{index + 1}</span>
                {active === index && (
                  <motion.span
                    className="mission-hero-slide-marker"
                    layoutId="hero-slide-marker"
                    transition={{ duration: reduced ? 0 : 0.3 }}
                  />
                )}
              </button>
            ))}
            <button
              type="button"
              className="mission-hero-arrow border-[#ffffff35]! [&:hover]:bg-[#ffffff15]! max-[768px]:w-7.5! max-[768px]:h-8!"
              aria-label="Next slide"
              onClick={() => select(active + 1)}
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="mission-hero-arrow mission-hero-pause border-[#ffffff35]! [&:hover]:bg-[#ffffff15]! max-[768px]:w-7.5! max-[768px]:h-8! max-[768px]:w-[23px]!"
              aria-label={
                playing
                  ? "Pause automatic slideshow"
                  : "Play automatic slideshow"
              }
              onClick={() => {
                setPlaying((value) => !value);
                setFocused(false);
              }}
            >
              {playing ? (
                <Pause size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
            </button>
          </div>
          <a
            href={slide.source}
            target="_blank"
            rel="noreferrer"
            className="mission-hero-credit text-[#c3cbde]! max-[768px]:text-[7px]!"
          >
            Illustrative photo: {slide.credit} / Pexels
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        </div>
        <span className="sr-only">{slide.alt}</span>
      </section>
    </MotionConfig>
  );
}
