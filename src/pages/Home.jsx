import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FeaturedSwiper from '../components/FeaturedSwiper'
import WhyChooseUs from '../components/WhyChooseUs'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import TripCategories from '../components/TripCategories'
import ImageGallery from '../components/ImageGallery'
import Stats from '../components/Stats'
import SpecialOffers from '../components/SpecialOffers'
import TravelTips from '../components/TravelTips'
import BookingFormModal from '../components/BookingFormModal'

import FAQ from '../components/FAQ'
import Newsletter from '../components/Newsletter'
import { trips } from '../data/trips'

const Home = () => {
  const [filteredTrips, setFilteredTrips] = useState(trips)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedTripTitle, setSelectedTripTitle] = useState('')

  const handleCategorySelect = (filterFunction) => {
    if (filterFunction) {
      setFilteredTrips(trips.filter(filterFunction))
    } else {
      setFilteredTrips(trips)
    }
  }

  const handleBookNow = (tripTitle) => {
    setSelectedTripTitle(tripTitle)
    setIsBookingOpen(true)
  }

  const closeBookingModal = () => {
    setIsBookingOpen(false)
    setSelectedTripTitle('')
  }

  return (
    <div className="animate-fade-in">
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="trips" className="py-16 animate-slide-up">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 animate-fade-in-delay">
            Featured Trips
          </h2>
          <FeaturedSwiper trips={filteredTrips} onBookNow={handleBookNow} />
        </div>
      </section>

      <section id="destinations">
        <TripCategories onCategorySelect={handleCategorySelect} />
      </section>
      <ImageGallery />
      <Stats />
      <SpecialOffers onBookNow={handleBookNow} />
      <TravelTips />
      <FAQ />
      <Newsletter />

      <WhyChooseUs />
      <Testimonials />
      <CTA />
      <section id="contact">
        <Footer />
      </section>
      <BookingFormModal
        key={selectedTripTitle}
        isOpen={isBookingOpen}
        onClose={closeBookingModal}
        tripTitle={selectedTripTitle}
      />
    </div>
  )
}

export default Home
