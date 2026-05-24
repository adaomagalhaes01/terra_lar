import { useState } from 'react';
import { ArrowRight, ShoppingCart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS, CATEGORIES } from '../data/mockData';

export default function Home() {
  const { addItem } = useCart();
  const [selectedSeason, setSelectedSeason] = useState<string>('Todas');

  const handleAddToCart = (e: React.MouseEvent, product: typeof PRODUCTS[0]) => {
    e.preventDefault();
    addItem({ id: product.id, name: product.name, price: product.price, unit: product.unit, image: product.image, origin: product.origin });
  };

  const filteredProducts = PRODUCTS.filter(p => selectedSeason === 'Todas' || p.season === selectedSeason || p.season === 'Ambas');

  return (
    <div className="overflow-x-hidden bg-white">
      {/* ── HERO (PARALLAX BACKGROUND) ── */}
      <section 
        className="relative pt-32 pb-24 bg-fixed bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm md:bg-white/40 md:backdrop-blur-none bg-gradient-to-r from-[#f0fdf4]/90 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <div className="space-y-6 bg-white/60 md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none backdrop-blur-md md:backdrop-blur-none">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-[#38a169] leading-tight tracking-tight drop-shadow-sm">
              Da Terra<br />Ao Seu Lar
            </h1>
            <p className="text-lg text-gray-800 md:text-gray-700 max-w-md font-medium">
              Conectamos produtores agrícolas do Huambo e Benguela diretamente à sua mesa em Luanda. Frescura garantida.
            </p>
            <div>
              <Link to="/produtos" className="inline-flex bg-[#38a169] hover:bg-[#38a169]/90 text-white px-8 py-3.5 rounded-full font-bold text-base items-center gap-2 transition-colors">
                Comprar Agora <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO CARDS (2 medium cards) ── */}
      <section className="py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="bg-[#fef9c3] rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center text-center sm:text-left">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 bg-[#fef9c3] flex items-center justify-center">
               <img src="https://spoonacular.com/cdn/ingredients_500x500/tomato.png" alt="Tomates" className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2">100% Frescos</h3>
              <p className="text-xs sm:text-sm text-primary/80 leading-relaxed font-medium">Colhidos diretamente dos nossos parceiros no Huambo e Benguela.</p>
            </div>
          </div>
          <div className="bg-[#dcfce3] rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center text-center sm:text-left">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 bg-[#dcfce3] flex items-center justify-center">
               <img src="https://spoonacular.com/cdn/ingredients_500x500/brown-onion.png" alt="Azeites e Temperos" className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#38a169] mb-2">Qualidade</h3>
              <p className="text-sm text-[#38a169]/80 leading-relaxed font-medium">Seleção rigorosa para garantir os melhores produtos na sua mesa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HORIZONTAL CATEGORY CARDS ── */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#38a169] mb-6">Categorias</h2>
          <div className="flex flex-wrap gap-4">
            {CATEGORIES.slice(1).map((cat) => (
              <div key={cat.name} className="bg-[#8dc63f]/10 border border-[#8dc63f]/20 rounded-full px-6 py-3 flex gap-3 items-center cursor-pointer hover:bg-[#8dc63f]/30 transition-colors">
                <span className="text-2xl leading-none">{cat.icon}</span>
                <span className="font-bold text-[#38a169]">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEASON FILTER & PRODUCTS ── */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-[#38a169]">Produtos Frescos</h2>
            <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-full">
              {['Todas', 'Cacimbo', 'Chuva'].map(season => (
                <button 
                  key={season}
                  onClick={() => setSelectedSeason(season)}
                  className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${selectedSeason === season ? 'bg-[#38a169] text-white shadow-md' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}
                >
                  {season === 'Todas' ? 'Todas Épocas' : `Época de ${season}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {filteredProducts.map(product => (
              <Link to={`/produto/${product.id}`} key={product.id} className="bg-white rounded-[1rem] p-2 sm:p-3 flex flex-col h-full border border-gray-100 hover:border-[#8dc63f] transition-all shadow-sm group">
                <div className="relative mb-2 overflow-hidden rounded-lg bg-gray-50/50 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-full h-20 sm:h-24 object-contain group-hover:scale-105 transition-transform duration-300 mix-blend-multiply drop-shadow-sm" />
                  {product.season !== 'Ambas' && (
                    <span className="absolute top-1 left-1 sm:top-2 sm:left-2 bg-white/90 text-[#38a169] px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold shadow-sm backdrop-blur-sm">
                      {product.season}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-gray-900 mb-1 leading-tight line-clamp-1">{product.name}</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-500 mb-2 sm:mb-3 flex-grow font-medium flex items-center gap-1 line-clamp-1">
                  <Leaf size={10} className="text-[#8dc63f] shrink-0"/> <span className="truncate">{product.origin}</span>
                </p>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                  <span className="font-bold text-xs sm:text-sm text-[#38a169] whitespace-nowrap">{product.price.toLocaleString('pt-AO')} <span className="text-[8px] sm:text-[9px] text-gray-400 font-normal">Kz</span></span>
                  <button onClick={(e) => handleAddToCart(e, product)} className="w-6 h-6 sm:w-8 sm:h-8 bg-[#8dc63f]/10 text-[#38a169] rounded-full flex items-center justify-center hover:bg-[#38a169] hover:text-white transition-colors shrink-0">
                     <ShoppingCart size={12} className="sm:w-[14px] sm:h-[14px]" />
                  </button>
                </div>
              </Link>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500">
                Nenhum produto encontrado para esta época.
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
