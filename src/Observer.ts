/**
 * Adds the "visible" class to elements as they scroll into view.
 *
 * - .slideInFromLeft  → becomes visible once and stays visible
 * - .Fade-In-Out      → visible while on screen, hidden again when it leaves
 *
 * Call it from useEffect so it runs after React has rendered the elements:
 *
 *   useEffect(() => initObserver(), [])
 *
 * Returns a cleanup function that stops observing.
 */
export function initObserver(
  selector: string = ".Fade-In-Out, .slideInFromLeft",
  threshold: number = 0.2
): () => void {
  const observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const el = entry.target

        if (el.classList.contains("slideInFromLeft")) {
          if (entry.isIntersecting) {
            el.classList.add("visible")
            observer.unobserve(el)
          }
        } else {
          el.classList.toggle("visible", entry.isIntersecting)
        }
      })
    },
    { threshold }
  )

  document
    .querySelectorAll<HTMLElement>(selector)
    .forEach((el) => observer.observe(el))

  return () => observer.disconnect()
}

export default initObserver
