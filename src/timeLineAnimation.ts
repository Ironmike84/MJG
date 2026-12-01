// src/timeLineAnimation.ts
//
// Each timeline block is "active" while its TOP edge sits between two lines:
//
//   ┌──────────────────────┐
//   │                      │  ← topLine (20% down)    scrolling down: block slides OUT here
//   │     ACTIVE ZONE      │
//   │                      │  ← bottomLine (75% down) scrolling down: block bounces IN here
//   └──────────────────────┘
//
// Scrolling up, the same thing happens in reverse.
// Because we watch the block's top edge (not the whole block), it starts leaving
// while most of it is still on screen, so you can see the exit animation.

export function initTimeline(
  bottomLine: number = 0.75,
  topLine: number = 0.2
): () => void {
  // The animation CSS only applies at 1170px+, so skip on smaller screens
  if (!window.matchMedia("(min-width: 1170px)").matches) return () => {}

  const blocks = Array.from(
    document.querySelectorAll<HTMLElement>(".cd-timeline-block")
  )
  const parts = (block: Element) =>
    block.querySelectorAll(".cd-timeline-img, .cd-timeline-content")

  const isActive = (block: Element) => {
    const top = block.getBoundingClientRect().top
    return top > window.innerHeight * topLine && top < window.innerHeight * bottomLine
  }

  // Animate in — only if the block is hidden or on its way out
  const show = (block: Element) =>
    parts(block).forEach((el) => {
      if (el.classList.contains("is-hidden") || el.classList.contains("bounce-out")) {
        el.classList.remove("is-hidden", "bounce-out")
        el.classList.add("bounce-in")
      }
    })

  // Animate out — only if the block is currently showing
  const hide = (block: Element) =>
    parts(block).forEach((el) => {
      if (!el.classList.contains("is-hidden") && !el.classList.contains("bounce-out")) {
        el.classList.remove("bounce-in")
        el.classList.add("bounce-out")
      }
    })

  // On load: blocks outside the zone start hidden (no animation),
  // blocks inside the zone simply appear.
  blocks.forEach((block) => {
    if (!isActive(block)) {
      parts(block).forEach((el) => el.classList.add("is-hidden"))
    }
  })

  // On scroll: check each block, at most once per frame
  let ticking = false
  const update = () => {
    blocks.forEach((block) => (isActive(block) ? show(block) : hide(block)))
    ticking = false
  }
  const onScroll = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(update)
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll)

  return () => {
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
  }
}
