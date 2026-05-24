import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ShoppingCart, Heart, Star, MapPin } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const { addItem } = useCart();

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAdd = (product: typeof PRODUCTS[0]) => {
    addItem({ id: product.id, name: product.name, price: product.price, unit: product.unit, image: product.image, origin: product.origin });
  };

  const badgeColor: Record<string, string> = {
    'Destaque': 'bg-primary text-white',
    'Top Vendas': 'bg-secondary text-white',
    'Promoção': 'bg-red-500 text-white',
    'Orgânico': 'bg-emerald-500 text-white',
    'Novo': 'bg-blue-500 text-white',
  };

  return (
    <div className="bg-[#f9fafb] min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-1">Nossos Produtos</h1>
            <p className="text-gray-500">Direto do campo para a sua mesa, sempre frescos.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <input type="text" placeholder="Pesquisar..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 rounded-full border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 w-full md:w-60 transition-all text-sm" />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-full hover:border-primary hover:text-primary transition-colors text-gray-700 font-medium shadow-sm text-sm">
              <Filter size={16} /><span className="hidden sm:inline">Filtros</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-3 mb-8 gap-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button key={cat.name} onClick={() => setActiveCategory(cat.name)}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium text-sm transition-all flex items-center gap-2 shrink-0 ${
                activeCategory === cat.name
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
              }`}>
              <span>{cat.icon}</span>{cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, index) => (
            <motion.div key={product.id}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-3xl p-4 border border-gray-100 hover:shadow-float transition-all group flex flex-col">
              <div className="relative h-52 rounded-2xl overflow-hidden mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Star size={11} className="text-yellow-400 fill-current" />{product.rating}
                </div>
                {product.badge && (
                  <div className={`absolute top-3 right-12 text-[10px] font-bold px-2 py-1 rounded-full ${badgeColor[product.badge] || 'bg-gray-700 text-white'}`}>
                    {product.badge}
                  </div>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
                  <Heart size={15} />
                </button>
              </div>
              <div className="flex flex-col flex-grow px-1">
                <div className="flex items-center gap-1 text-xs font-medium text-primary mb-1">
                  <MapPin size={11} /><span>{product.origin}</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{product.name}</h3>
                <p className="text-xs text-gray-400 mb-4">{product.stock} em stock</p>
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-gray-900">{product.price.toLocaleString('pt-AO')}</span>
                    <span className="text-xs text-gray-500 ml-1">Kz/{product.unit}</span>
                  </div>
                  <motion.button onClick={() => handleAdd(product)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    className="w-11 h-11 bg-primary rounded-full flex items-center justify-center text-white shadow-md shadow-primary/30">
                    <ShoppingCart size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Nenhum produto encontrado</h3>
            <p className="text-gray-500">Tente outra pesquisa ou categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
