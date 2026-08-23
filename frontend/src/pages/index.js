import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import BotCard from '../components/BotCard';
import LoadingAnimation from '../components/LoadingAnimation';

export default function Home() {
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    sortBy: 'popularity'
  });

  useEffect(() => {
    fetchBots();
  }, [filters]);

  const fetchBots = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(`/api/bots?${queryParams}`);
      const data = await response.json();
      setBots(data.data);
    } catch (error) {
      console.error('Error fetching bots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    // Debounce search
    if (searchTimeout) clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: query }));
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header onSearch={handleSearch} />
      <HeroSection />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-4">
            <select
              className="glassmorphism px-4 py-2 rounded-lg text-white bg-transparent"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="">Все категории</option>
              <option value="marketing">Маркетинг</option>
              <option value="crypto">Криптовалюты</option>
              <option value="moderation">Модерация</option>
              <option value="ai">ИИ</option>
            </select>
            
            <select
              className="glassmorphism px-4 py-2 rounded-lg text-white bg-transparent"
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            >
              <option value="popularity">По популярности</option>
              <option value="price_low">Сначала дешевле</option>
              <option value="price_high">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
              <option value="newest">Новинки</option>
            </select>
          </div>
        </motion.div>

        {/* Bots Grid */}
        {loading ? (
          <LoadingAnimation />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bots.map((bot, index) => (
              <BotCard key={bot.id} bot={bot} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}