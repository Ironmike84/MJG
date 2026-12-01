"use client"

import React, {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"

export interface SlideInFromRightProps {
  children?: ReactNode
  /** How far to the right (px) the div sits when hidden. Default: 120 */
  distance?: number
  /** Animation duration in ms. Default: 700 */
  duration?: number
  /** CSS easing function. Default: smooth ease-out */
  easing?: string
  /** Fraction of the div that must be visible to trigger (0–1). Default: 0.2 */
  threshold?: number
  className?: string
  style?: CSSProperties
}

export default function SlideInFromRight({
  children,
  distance = 120,
  duration = 700,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  threshold = 0.2,
  className,
  style,
}: SlideInFromRightProps) {
  // Watch the outer wrapper (it never moves), so the slide can't cause flicker.
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting), // in view → slide in; out → slide back
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    // Clips the div while it's off to the right, so there's no sideways scrollbar.
    <div ref={ref} style={{ overflowX: "clip" }}>
      <div
        className={className}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateX(0)" : `translateX(${distance}px)`,
          transition: `transform ${duration}ms ${easing}, opacity ${duration}ms ${easing}`,
          willChange: "transform, opacity",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  )
}
