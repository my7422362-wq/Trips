import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import TripCard from './TripCard'
import { trips } from '../data/trips'

const FeaturedSwiper = ({ onBookNow }) => {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        grabCursor={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        className="pb-12"
      >
        {trips.map((trip, index) => (
          <SwiperSlide key={trip.id}>
            <TripCard
              id={trip.id}
              image={trip.images[0]}
              title={trip.title}
              description={trip.description}
              price={trip.price}
              delay={index * 0.1}
              onBookNow={onBookNow}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default FeaturedSwiper
