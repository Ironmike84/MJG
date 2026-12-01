import { useEffect, useRef, useState, ReactNode } from "react"
import "../index.css"

interface SlideInFromLeftProps {
  children: ReactNode
  className?: string
}
function SlideInFromLeft({ children, className = "" }: SlideInFromLeftProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold: 0.2 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`slideInFromLeft ${visible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  )
}

export default SlideInFromLeft
