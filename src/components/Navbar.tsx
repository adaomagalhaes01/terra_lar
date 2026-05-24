import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { PRODUCTS } from '../data/mockData';

export default function Navbar() {
  const { count, openCart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const searchResults = PRODUCTS.filter(p => searchTerm && p.name.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 5);

  const handleLogout = () => { logout(); setUserMenuOpen(false); navigate('/'); };

  return (
    <>
      <AnimatePresence>
        {searchFocused && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex justify-center items-start pt-[15vh] px-4"
            onClick={() => setSearchFocused(false)}
          >
            <div 
              className="w-full max-w-3xl relative" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full">
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Pesquisar produtos frescos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border-2 border-primary/20 rounded-full py-4 px-8 pr-16 focus:outline-none focus:ring-4 focus:ring-primary/30 focus:border-primary transition-all text-lg shadow-2xl" 
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors shadow-md">
                  <Search size={20} />
                </button>
              </div>
              
              <AnimatePresence>
                {searchTerm && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 max-h-[60vh] overflow-y-auto"
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map(p => (
                        <Link 
                          key={p.id} 
                          to={`/produto/${p.id}`}
                          onClick={() => { setSearchFocused(false); setSearchTerm(''); }}
                          className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                        >
                          <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover" />
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">{p.name}</h4>
                            <p className="text-primary font-medium">{p.price.toLocaleString('pt-AO')} Kz</p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="p-8 text-center text-gray-500 text-lg">
                        Nenhum produto encontrado para "{searchTerm}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 w-full">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-primary shrink-0" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src="/logoLar.JPG" alt="Da Terra ao Lar" className="h-20 w-auto object-contain" />
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex flex-1 max-w-xl mx-8 relative">
          <input 
            type="text" 
            placeholder="Pesquisar produtos frescos..."
            value={searchTerm}
            onFocus={() => setSearchFocused(true)}
            readOnly
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 px-6 pr-12 cursor-text transition-all text-sm focus:outline-none" 
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
            <Search size={15} />
          </button>
        </div>

        {/* Nav + Actions */}
        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-primary transition-colors">Início</Link>
            <Link to="/produtos" className="hover:text-primary transition-colors">Produtos</Link>
            <Link to="/entrega" className="hover:text-primary transition-colors">Entrega</Link>
          </nav>

          <button onClick={openCart} className="relative p-2 text-gray-600 hover:text-primary transition-colors shrink-0">
            <ShoppingCart size={22} />
            {count > 0 && (
              <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {count}
              </motion.span>
            )}
          </button>

          <button className="p-2 text-gray-600 hover:text-red-500 transition-colors shrink-0">
            <Heart size={22} />
          </button>

          {/* User Menu */}
          <div className="relative">
            {isAuthenticated ? (
              <>
                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-sm font-medium text-primary border-2 border-primary/20 hover:border-primary/50 px-3 py-2 rounded-full transition-all">
                  <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                    {user?.name.charAt(0)}
                  </div>
                  <span className="hidden sm:inline">{user?.name.split(' ')[0]}</span>
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-float border border-gray-100 overflow-hidden z-50">
                      {user?.role === 'admin' && (
                        <Link to="/admin" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-sm font-medium text-gray-700">
                          <LayoutDashboard size={16} />Dashboard Admin
                        </Link>
                      )}
                      <Link to="/perfil" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-sm font-medium text-gray-700">
                        <User size={16} />Meu Perfil
                      </Link>
                      <button onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-sm font-medium text-red-500 w-full">
                        <LogOut size={16} />Sair
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link to="/login"
                className="hidden sm:flex items-center gap-2 text-sm font-semibold text-white bg-primary hover:bg-primary/90 px-5 py-2.5 rounded-full transition-all shadow-md shadow-primary/20">
                <User size={16} />Entrar
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-gray-100 bg-white">
            <nav className="flex flex-col p-4 gap-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="px-4 py-3 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl font-medium">Início</Link>
              <Link to="/produtos" onClick={() => setMobileOpen(false)} className="px-4 py-3 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl font-medium">Produtos</Link>
              <Link to="/entrega" onClick={() => setMobileOpen(false)} className="px-4 py-3 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl font-medium">Entrega</Link>
              {!isAuthenticated && (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="mt-2 px-4 py-3 bg-primary text-white rounded-xl font-semibold text-center">Entrar / Registar</Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
