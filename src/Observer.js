const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.target.classList.contains("slideInFromLeft")) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
          observer.unobserve(entry.target)
        }
      } else {
        entry.target.classList.toggle("visible", entry.isIntersecting)
      }
    })
  },
  { threshold: 0.2 }
)

document
  .querySelectorAll(".Fade-In-Out, .slideInFromLeft")
  .forEach((el) => observer.observe(el))
