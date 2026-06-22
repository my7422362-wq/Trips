import { useState, useEffect, useRef } from 'react'

const stats = [
  { label: 'Happy Travelers', value: 10000, suffix: '+' },
  { label: 'Trips', value: 500, suffix: '+' },
  { label: 'Years Experience', value: 10, suffix: '+' }
]

const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isVisible) {
      let start = 0
      const increment = end / (duration / 16)
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [isVisible, end, duration])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

const Stats = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold mb-2">
                <CountUp end={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-xl font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
