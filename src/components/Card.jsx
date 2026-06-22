import Button from './Button'

const Card = ({ image, title, description, buttonText }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <Button>{buttonText}</Button>
      </div>
    </div>
  )
}

export default Card
