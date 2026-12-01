import { useEffect, useRef, useState, CSSProperties, ReactNode } from "react"

interface SlideInCardProps {
  children: ReactNode
  /** How far (px) off to the right the card starts. Default: 200 */
  distance?: number
  /** Animation length in ms. Default: 800 */
  duration?: number
  /** Extra wait (ms) before animating — handy for staggering several cards. Default: 0 */
  delay?: number
  /**
   * Where the trigger line sits, as a fraction of screen height from the top.
   * 0.8 = when the top of the card passes 80% down the screen. Default: 0.8
   */
  triggerPoint?: number
  /** true: animate only the first time. false: slide back out when you scroll back up. Default: false */
  once?: boolean
  className?: string
  style?: CSSProperties
}

export default function SlideInCard({
  children,
  distance = 200,
  duration = 800,
  delay = 0,
  triggerPoint = 0.8,
  once = false,
  // className,
  style,
}: SlideInCardProps) {
  // We measure this wrapper, NOT the moving card, so the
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
        // Card is back below the trigger line = user scrolled up: reset.
        setVisible(false)
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(check)
      }
    }

    check() // handle cards already on screen at page load

    // capture: true catches scrolling of ANY element, not just the window.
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
    // overflow: hidden stops the off-screen card from causing a sideways scrollbar.
    // padding gives the card's shadow room so it isn't clipped.
    <div ref={wrapperRef} style={{ overflow: "hidden", padding: 12 }}>
      <div
        className="Data-Card"
        style={{
          // Default card look — override with `style` or `className`.
          // color: "orange",
          // background: "#2b2929",
          // borderColor: "orange",
          // borderStyle: "dotted",
          // borderRadius: 12,
          // boxShadow: "0 4px 12px rgba(0, 0, 0, 0.45)",
          padding: 24,

          // Animation
          transform: visible ? "translateX(0)" : `translateX(${distance}px)`,
          opacity: visible ? 1 : 0,
          transition: `transform ${duration}ms ease-out ${delay}ms, opacity ${duration}ms ease-out ${delay}ms`,
          willChange: "transform, opacity",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  )
}
