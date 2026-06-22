import { FaFacebookF, FaInstagram, FaLinkedinIn, FaLink, FaPhoneAlt } from 'react-icons/fa'
import { IoMail } from 'react-icons/io5'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <div className="flex justify-center space-x-6">
            <a href="https://www.linkedin.com/in/muhammed-youssif-48b799369" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <FaLinkedinIn size={24} />
            </a>
            <a href="https://www.facebook.com/share/1BdTkbLAD6/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <FaFacebookF size={24} />
            </a>
            <a href="https://www.instagram.com/invites/contact/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <FaInstagram size={24} />
            </a>
            <a href="https://my7422362-wq.github.io/portfolio/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <FaLink size={24} />
            </a>
            <a href="tel:01013556821" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <FaPhoneAlt size={24} />
            </a>
            <a href="mailto:my7422362@gmail.com" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <IoMail size={24} />
            </a>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8">
          <p className="text-gray-400">&copy; 2024 Muhammed Youssif. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
