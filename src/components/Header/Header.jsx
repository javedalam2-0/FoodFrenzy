import './Header.css'
import { useState, useEffect, useRef } from 'react'

const slides = [
  {
    id: 1,
    image: '/pizza.png',
    tag: '🔥 Limited Time Offer',
    title: 'Taste the\nUnforgettable',
    highlight: 'Pizza',
    desc: 'Stone-baked to perfection. Delivered hot in 30 mins.',
    cta: 'Order Now',
    accent: '#ff4c24',
  },
  {
    id: 2,
    image: '/burger.png',
    tag: '⭐ Chef\'s Special',
    title: 'Bold Flavours,\nBig',
    highlight: 'Burgers',
    desc: 'Smash-style patties with premium toppings. Just the way you like it.',
    cta: 'Explore Menu',
    accent: '#e8a020',
  },
  {
    id: 3,
    image: '/ramen.jpg',
    tag: '🍜 Asian Favourites',
    title: 'Slurp-Worthy',
    highlight: 'Ramen',
    desc: 'Rich broths, fresh noodles, and toppings that hit different.',
    cta: 'Order Now',
    accent: '#2196f3',
  },
  {
    id: 4,
    image: '/tacos.jpg',
    tag: '🌮 Street Bites',
    title: 'Fiesta on\nEvery',
    highlight: 'Bite',
    desc: 'Crispy tacos loaded with fresh salsas. Street food, delivered.',
    cta: 'Order Now',
    accent: '#22c55e',
  },
]

const INTERVAL = 4500

const Header = () => {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)
  const [animating, setAnimating] = useState(false)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)
  const total = slides.length

  const goTo = (idx, fromAuto = false) => {
    if (animating) return
    const next = (idx + total) % total
    if (next === current) return
    setPrev(current)
    setCurrent(next)
    setAnimating(true)
    setTimeout(() => { setPrev(null); setAnimating(false) }, 700)
    if (!fromAuto) resetTimer()
  }

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (!paused) setCurrent(c => { const n = (c + 1) % total; setPrev(c); setAnimating(true); setTimeout(() => { setPrev(null); setAnimating(false) }, 700); return n })
    }, INTERVAL)
  }

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setPrev(c => c)
      setCurrent(c => {
        const n = (c + 1) % total
        setPrev(c)
        setAnimating(true)
        setTimeout(() => { setPrev(null); setAnimating(false) }, 700)
        return n
      })
    }, INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [])

  const slide = slides[current]
  const prevSlide = prev !== null ? slides[prev] : null

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background layers */}
      {prevSlide && (
        <div
          className="hero-bg hero-bg-prev"
          style={{ backgroundImage: `url(${prevSlide.image})` }}
        />
      )}
      <div
        className={`hero-bg hero-bg-current ${animating ? 'hero-bg-enter' : ''}`}
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      {/* Dark overlay */}
      <div className="hero-overlay" style={{ '--accent': slide.accent }} />

      {/* Content */}
      <div className={`hero-content ${animating ? 'content-enter' : ''}`} key={current}>
        <span className="hero-tag">{slide.tag}</span>

        <h1 className="hero-title">
          {slide.title.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
          <em className="hero-highlight" style={{ color: slide.accent }}>
            {slide.highlight}
          </em>
        </h1>

        <p className="hero-desc">{slide.desc}</p>

        <button
          className="hero-cta"
          style={{ background: slide.accent }}
        >
          {slide.cta} →
        </button>
      </div>

      {/* Slide counter */}
      <div className="hero-counter">
        <span className="counter-current">
          {String(current + 1).padStart(2, '0')}
        </span>
        <div className="counter-bar">
          <div
            className="counter-fill"
            style={{
              background: slide.accent,
              width: `${((current + 1) / total) * 100}%`,
              transition: animating ? 'none' : 'width 0.4s ease',
            }}
          />
        </div>
        <span className="counter-total">{String(total).padStart(2, '0')}</span>
      </div>

      {/* Dot indicators */}
      <div className="hero-dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            style={i === current ? { background: slide.accent } : {}}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrow buttons */}
      <button className="hero-arrow arrow-left" onClick={() => goTo(current - 1)} aria-label="Previous">
        ‹
      </button>
      <button className="hero-arrow arrow-right" onClick={() => goTo(current + 1)} aria-label="Next">
        ›
      </button>

      {/* Bottom fade */}
      <div className="hero-fade" />
    </div>
  )
}

export default Header