import { useEffect, useRef, useState, CSSProperties } from "react"

interface SlideInImageProps {
  src: string
  alt: string
  /** How far (px) off to the right the image starts. Default: 200 */
  distance?: number
  /** Animation length in ms. Default: 800 */
  duration?: number
  /**
   * Where the trigger line sits, as a fraction of screen height from the top.
   * 0.8 = when the top of the image passes 80% down the screen. Default: 0.8
   */
  triggerPoint?: number
  /** true: animate only the first time. false: slide back out when you scroll back up. Default: false */
  once?: boolean
  className?: string
  style?: CSSProperties
}

export default function SlideInImage({
  src,
  alt,
  distance = 200,
  duration = 800,
  triggerPoint = 0.8,
  once = false,
  className,
  style,
}: SlideInImageProps) {
  // We measure this wrapper, NOT the moving image, so the
  // animation itself never interferes with the measurement.
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    let ticking = false

    const check = () => {
      ticking = false
      const top = el.getBoundingClientRect().top
      const passedLine = top < window.innerHeight * triggerPoint

      if (passedLine) {
        setVisible(true)
      } else if (!once) {
        // Image is back below the trigger line = user scrolled up: reset.
        setVisible(false)
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(check)
      }
    }

    check() // handle images already on screen at page load

    // capture: true catches scrolling of ANY element, not just the window,
    // so this works even if your app scrolls inside a div.
    window.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    })
    window.addEventListener("resize", onScroll)

    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true })
      window.removeEventListener("resize", onScroll)
    }
  }, [triggerPoint, once])

  return (
    <div ref={wrapperRef} style={{ overflow: "hidden" }} className={className}>
      <img
        src={src}
        alt={alt}
        style={{
          display: "block",
          maxWidth: "100%",
          marginLeft: "25px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.8)",
          borderRadius: "23px",
          transform: visible ? "translateX(0)" : `translateX(${distance}px)`,
          opacity: visible ? 1 : 0,
          transition: `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`,
          willChange: "transform, opacity",

          ...style,
        }}
      />
    </div>
  )
}

/* ---------- Example usage ----------

import SlideInImage from "./SlideInImage";

export default function App() {
  return (
    <main>
      <section style={{ height: "100vh" }}>Scroll down…</section>

      <SlideInImage src="/images/hero.jpg" alt="Product photo" />

      <section style={{ height: "100vh" }} />
    </main>
  );
}

------------------------------------- */
