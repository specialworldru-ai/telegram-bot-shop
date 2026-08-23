import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Download, Eye, Zap } from 'lucide-react';

const BotCard = ({ bot }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.05,
        rotateX: 5,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glassmorphism rounded-xl overflow-hidden">
        {/* Cover Image / Video */}
        <div className="relative h-48 overflow-hidden">
          {isHovered && bot.video_url ? (
            <video
              src={bot.video_url}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={bot.cover_image}
              alt={bot.title}
              className="w-full h-full object-cover"
            />
          )}
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex space-x-2">
            {bot.is_verified && (
              <span className="px-2 py-1 bg-green-500/80 backdrop-blur-sm rounded text-xs">
                ✓ Проверено
              </span>
            )}
            {bot.is_new && (
              <span className="px-2 py-1 bg-blue-500/80 backdrop-blur-sm rounded text-xs">
                Новинка
              </span>
            )}
            {bot.is_featured && (
              <span className="px-2 py-1 bg-purple-500/80 backdrop-blur-sm rounded text-xs flex items-center">
                <Zap size={12} className="mr-1" /> Хит
              </span>
            )}
          </div>

          {/* Discount */}
          {bot.old_price && (
            <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/80 backdrop-blur-sm rounded text-xs">
              -{Math.round((1 - bot.price / bot.old_price) * 100)}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white mb-2">
            {bot.title}
          </h3>
          
          <p className="text-sm text-gray-400 mb-3 line-clamp-2">
            {bot.description}
          </p>

          {/* Meta info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Star className="text-yellow-400" size={16} />
              <span className="text-sm text-gray-300">
                {bot.avg_rating || 'Нет оценок'}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Download size={14} />
              <span>{bot.sales_count || 0} продаж</span>
            </div>
          </div>

          {/* Price and actions */}
          <div className="flex items-center justify-between">
            <div>
              {bot.old_price && (
                <span className="text-sm text-gray-500 line-through mr-2">
                  ${bot.old_price}
                </span>
              )}
              <span className="text-xl font-bold text-white">
                ${bot.price}
              </span>
            </div>
            
            <div className="flex space-x-2">
              {bot.demo_bot_url && (
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://t.me/${bot.demo_bot_url}`}
                  target="_blank"
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg"
                >
                  <Eye size={16} className="text-gray-300" />
                </motion.a>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg text-sm font-medium"
              >
                Купить
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BotCard;