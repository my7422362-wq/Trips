import { useState, useEffect } from 'react'

const offers = [
  {
    id: 1,
    title: "Summer Diving Special",
    description: "Get 20% off on all diving packages this summer",
    discount: "20%",
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    title: "Luxury Resort Deal",
    description: "Exclusive 30% discount on luxury resorts",
    discount: "30%",
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    title: "Adventure Package",
    description: "Save 15% on adventure trips and excursions",
    discount: "15%",
    endTime: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
]

const CountdownTimer = ({ endTime }) => {
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = endTime.getTime() - now

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24))
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((distance % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime])

  return (
    <div className="flex space-x-2 text-sm">
      <div className="text-center">
        <div className="font-bold">{timeLeft.days || 0}</div>
        <div className="text-xs">Days</div>
      </div>
      <div className="text-center">
        <div className="font-bold">{timeLeft.hours || 0}</div>
        <div className="text-xs">Hours</div>
      </div>
      <div className="text-center">
        <div className="font-bold">{timeLeft.minutes || 0}</div>
        <div className="text-xs">Min</div>
      </div>
      <div className="text-center">
        <div className="font-bold">{timeLeft.seconds || 0}</div>
        <div className="text-xs">Sec</div>
      </div>
    </div>
  )
}

const SpecialOffers = ({ onBookNow }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Special Offers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <div className="relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                  {offer.discount} OFF
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Offer ends in:</div>
                  <CountdownTimer endTime={offer.endTime} />
                </div>
                <button
                  onClick={() => onBookNow(offer.title)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers
