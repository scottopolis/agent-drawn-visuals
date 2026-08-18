import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Diagram } from './Diagram'
import './styles.css'

function App() {
  useEffect(() => {
    const advanceSlide = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowRight') return

      const slides = [...document.querySelectorAll<HTMLElement>('.article-header, .article-section')]
      if (slides.length < 2) return

      const currentIndex = slides.reduce((closestIndex, slide, index) => {
        const distance = Math.abs(slide.getBoundingClientRect().top)
        const closestDistance = Math.abs(slides[closestIndex].getBoundingClientRect().top)
        return distance < closestDistance ? index : closestIndex
      }, 0)
      const nextSlide = slides[currentIndex + 1]

      if (nextSlide) {
        event.preventDefault()
        nextSlide.scrollIntoView({ behavior: 'smooth' })
      }
    }

    window.addEventListener('keydown', advanceSlide)
    return () => window.removeEventListener('keydown', advanceSlide)
  }, [])

  return (
    <main className="page-shell">
      <Diagram />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
