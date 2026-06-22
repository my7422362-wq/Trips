import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { trips } from '../data/trips'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BookingFormModal from '../components/BookingFormModal'

const TripDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedTripTitle, setSelectedTripTitle] = useState('')
  const trip = trips.find(t => t.id === parseInt(id))

  const handleBookNow = (title) => {
    setSelectedTripTitle(title)
    setIsBookingOpen(true)
  }

  const closeBookingModal = () => {
    setIsBookingOpen(false)
    setSelectedTripTitle('')
  }

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Trip Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <img
          src={trip.images[0]}
          alt={trip.title}
          className="w-full h-full object-cover animate-slide-up"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute bottom-8 left-8 text-white animate-fade-in-delay">
          <h1 className="text-5xl font-bold mb-4">{trip.title}</h1>
          <div className="flex items-center gap-6 text-xl">
            <span className="bg-blue-600 px-4 py-2 rounded-full font-semibold">{trip.price}</span>
            <span className="bg-green-600 px-4 py-2 rounded-full font-semibold">{trip.duration}</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Description Section */}
        <section className="mb-16 animate-slide-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 relative">
            <span className="relative z-10">About This Trip</span>
            <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">{trip.description}</p>
        </section>

        {/* Highlights Section */}
        <section className="mb-16 animate-slide-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 relative">
            <span className="relative z-10">Trip Highlights</span>
            <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trip.highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{highlight}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section className="mb-16 animate-slide-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 relative">
            <span className="relative z-10">Gallery</span>
            <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trip.images.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer transform transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image}
                  alt={`${trip.title} ${index + 1}`}
                  className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center animate-slide-up">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">Ready to Book Your Adventure?</h2>
            <p className="text-xl mb-8 opacity-90">Don't miss out on this incredible experience. Secure your spot today!</p>
            <button
              onClick={() => handleBookNow(trip.title)}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 active:scale-95"
            >
              Book This Trip Now
            </button>
          </div>
        </section>
      </div>

      <Footer />
      <BookingFormModal
        key={selectedTripTitle}
        isOpen={isBookingOpen}
        onClose={closeBookingModal}
        tripTitle={selectedTripTitle}
      />
    </div>
  )
}

export default TripDetails
