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
        className="mission-hero"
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
        <div className="mission-hero-grid" aria-hidden="true" />
        <motion.div
          className="mission-hero-photographs"
          style={{ x, y }}
          aria-hidden="true"
        >
          {slides.map((item, index) => (
            <motion.div
              className="mission-hero-photo"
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
        <div className="mission-hero-wash" aria-hidden="true" />
        <svg
          className="mission-hero-orbits"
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
          className="mission-hero-star mission-hero-star-left"
          aria-hidden="true"
        >
          &#10022;
        </div>
        <div
          className="mission-hero-star mission-hero-star-right"
          aria-hidden="true"
        >
          &#10022;
        </div>
        <div
          className="mission-hero-side mission-hero-side-left"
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
          className="mission-hero-side mission-hero-side-right"
          aria-hidden="true"
        >
          DIGNITY
          <br />
          EQUALITY
          <br />
          JUSTICE
        </div>

        <div className="mission-hero-content">
          <p className="mission-hero-kicker">
            <i aria-hidden="true" />
            People&apos;s Voice Human Rights Organization
            <i aria-hidden="true" />
          </p>
          <div
            className="mission-hero-message"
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
                <h1 className="mission-hero-title">
                  <span>{slide.line}</span>
                  <span>
                    {slide.lead}
                    <em>{slide.accent}</em>
                  </span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mission-hero-description">
            <strong>We are an independent human rights NGO in India.</strong>
            We offer free guidance on rights violations, support with
            complaints, and referrals to appropriate authorities.
          </p>
          <div className="mission-hero-actions">
            <Link href={slide.href} className="mission-hero-primary">
              {slide.action}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href={slide.secondaryHref} className="mission-hero-secondary">
              {slide.secondary}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mission-hero-image-label">
          <span />
          <p>{slide.focus}</p>
        </div>
        <a
          className="mission-hero-scroll"
          href="#home-helplines"
          aria-label="Explore community support below"
        >
          <ArrowDown size={18} aria-hidden="true" />
        </a>
        <div className="mission-hero-footer">
          <div className="mission-hero-signature">
            <span className="mission-hero-live-dot" />
            <span>
              PEOPLE'S VOICE{" "}
              <span className="mission-hero-signature-detail">
                / HUMAN RIGHTS FOR ALL
              </span>
            </span>
          </div>
          <div
            className="mission-hero-controls"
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
              className="mission-hero-arrow"
              aria-label="Previous slide"
              onClick={() => select(active - 1)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            {slides.map((item, index) => (
              <button
                key={item.label}
                className="mission-hero-slide-choice"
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
              className="mission-hero-arrow"
              aria-label="Next slide"
              onClick={() => select(active + 1)}
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="mission-hero-arrow mission-hero-pause"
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
            className="mission-hero-credit"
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
