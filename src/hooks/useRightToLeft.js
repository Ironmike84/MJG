import { useEffect } from "react"

/**
 * Slides every element with class "Right-to-Left" in from the right
 * the first time it scrolls into view.
 *
 * Call once near the top of your app (e.g. in App.jsx).
 * Also picks up .Right-to-Left elements added later (route changes, lazy content).
 *
 * @param {Object} options
 * @param {number} options.threshold  How much of the element must be visible (0–1)
 * @param {boolean} options.once      true = animate only the first time; false = replay each time it re-enters
 */
export default function useRightToLeft({ threshold = 0.2, once = true } = {}) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove("is-visible")
          }
        })
      },
      { threshold }
    )

    const observeAll = (root = document) => {
      root
        .querySelectorAll?.(".Right-to-Left:not(.is-visible)")
        .forEach((el) => observer.observe(el))
    }

    observeAll()

    // Catch elements React mounts later
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((m) =>
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          if (node.classList.contains("Right-to-Left")) observer.observe(node)
          observeAll(node)
        })
      )
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [threshold, once])
}
