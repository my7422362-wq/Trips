import { useNavigate } from 'react-router-dom'

const TripCard = ({ id, image, title, description, price, delay = 0, onBookNow }) => {
  const navigate = useNavigate()

  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group transform transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}s`, animationFillMode: 'forwards' }}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transform transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex gap-2">
          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-95 relative overflow-hidden group/btn"
            onClick={() => navigate(`/trip/${id}`)}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Details
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
          <button
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-xl transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:ring-2 hover:ring-green-400 hover:ring-offset-2 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 active:scale-95 active:translate-y-0.5 transform hover:-translate-y-0.5"
            onClick={() => onBookNow ? onBookNow(title) : navigate(`/booking/${id}`)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default TripCard
