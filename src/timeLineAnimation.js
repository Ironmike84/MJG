function initTimeline() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("bounce-in")
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.25 }
  )

  document
    .querySelectorAll(".cd-timeline-block")
    .forEach((el) => observer.observe(el))

  return () => observer.disconnect() // cleanup
}

export default initTimeline
