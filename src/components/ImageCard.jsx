import { motion } from 'framer-motion';

const ImageCard = ({ src, alt, index }) => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeInOut' }}
      whileHover={{ scale: 1.05 }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
        <span className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          View
        </span>
      </div>
    </motion.div>
  );
};

export default ImageCard;
