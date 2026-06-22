import { useState } from 'react'

const categories = [
  {
    id: 'diving',
    title: 'Diving',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0 9c-1.657 0-3-4.03-3-9s1.343-9 3-9m0 18c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    filter: (trip) => trip.highlights.some(h => h.toLowerCase().includes('diving'))
  },
  {
    id: 'safari',
    title: 'Safari',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    filter: (trip) => trip.highlights.some(h => h.toLowerCase().includes('safari'))
  },
  {
    id: 'luxury-resorts',
    title: 'Luxury Resorts',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    filter: (trip) => trip.highlights.some(h => h.toLowerCase().includes('luxury') || h.toLowerCase().includes('resort'))
  },
  {
    id: 'adventure',
    title: 'Adventure',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    filter: (trip) => trip.highlights.some(h => h.toLowerCase().includes('adventure') || h.toLowerCase().includes('trek') || h.toLowerCase().includes('camping'))
  }
]

const TripCategories = ({ onCategorySelect }) => {
  const [selectedCategory, setSelectedCategory] = useState(null)

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.id)
    onCategorySelect(category.filter)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Trip Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category)}
              className={`bg-white p-6 rounded-lg shadow-md cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 hover:text-white ${
                selectedCategory === category.id ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white scale-105' : 'text-gray-800'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TripCategories
