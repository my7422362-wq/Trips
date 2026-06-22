import { motion } from 'framer-motion'

const TripDetailsModal = ({ isOpen, onClose, trip }) => {
  if (!isOpen) return null

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Trip Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{trip.title}</h3>
        <p className="text-gray-600 mb-4">{trip.description}</p>

        {trip.itinerary && (
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Itinerary</h4>
            <p className="text-gray-600 text-sm">{trip.itinerary}</p>
          </div>
        )}

        {trip.food && (
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Food & Dining</h4>
            <p className="text-gray-600 text-sm">{trip.food}</p>
          </div>
        )}

        {trip.activities && (
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Activities</h4>
            <p className="text-gray-600 text-sm">{trip.activities}</p>
          </div>
        )}

        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-blue-600">{trip.price}</span>
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default TripDetailsModal
