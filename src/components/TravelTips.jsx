import { useState } from 'react'

const tips = [
  {
    id: 1,
    title: 'Best Time to Visit',
    content: 'The best time to visit Egypt is from October to April when temperatures are milder. Avoid the summer months (June-August) due to extreme heat.'
  },
  {
    id: 2,
    title: 'What to Pack',
    content: 'Pack light clothing, comfortable walking shoes, sunscreen, hat, sunglasses, and swimwear. Don\'t forget your passport and travel insurance.'
  },
  {
    id: 3,
    title: 'Safety Tips',
    content: 'Stay hydrated, respect local customs, use reputable transportation, and keep valuables secure. Follow your guide\'s instructions for a safe trip.'
  }
]

const TravelTips = () => {
  const [expandedTip, setExpandedTip] = useState(null)

  const toggleTip = (id) => {
    setExpandedTip(expandedTip === id ? null : id)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Travel Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => toggleTip(tip.id)}
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">{tip.title}</h3>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    expandedTip === tip.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed">{tip.content}</p>
                </div>
                <div className="mt-4 flex justify-center">
                  <svg
                    className={`w-6 h-6 transition-transform duration-300 ${
                      expandedTip === tip.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TravelTips
