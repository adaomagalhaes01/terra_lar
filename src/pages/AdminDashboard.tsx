import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Package, ShoppingBag, Users, TrendingUp, Truck, LogOut, Plus, Edit2, Trash2, Eye, Check, X } from 'lucide-react';
import { PRODUCTS, ORDERS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Produtos', icon: Package },
  { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
  { id: 'customers', label: 'Clientes', icon: Users },
  { id: 'deliveries', label: 'Entregas', icon: Truck },
];

const STATS = [
  { label: 'Vendas Hoje', value: '287.500 Kz', change: '+12%', color: 'text-primary', bg: 'bg-primary/10', icon: TrendingUp },
  { label: 'Pedidos Hoje', value: '24', change: '+5', color: 'text-secondary', bg: 'bg-secondary/10', icon: ShoppingBag },
  { label: 'Clientes Activos', value: '1.482', change: '+8%', color: 'text-blue-600', bg: 'bg-blue-100', icon: Users },
  { label: 'Entregas Pendentes', value: '7', change: '-2', color: 'text-purple-600', bg: 'bg-purple-100', icon: Truck },
];

const STATUS_COLORS: Record<string, string> = {
  'Entregue': 'bg-green-100 text-green-700',
  'Em trânsito': 'bg-blue-100 text-blue-700',
  'Preparando': 'bg-yellow-100 text-yellow-700',
  'Pendente': 'bg-gray-100 text-gray-700',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="flex h-screen bg-[#f9fafb] overflow-hidden">
      {/* Sidebar */}
      <motion.aside animate={{ width: sidebarOpen ? 256 : 72 }} transition={{ duration: 0.3 }}
        className="bg-primary text-white flex flex-col overflow-hidden shrink-0 z-20">
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 hover:bg-white/20 transition-colors">
            <LayoutDashboard size={18} />
          </button>
          {sidebarOpen && <div className="leading-none"><p className="font-extrabold text-sm">Da Terra ao Lar</p><p className="text-xs text-white/60">Painel Admin</p></div>}
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${activeTab === id ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`}>
              <Icon size={20} className="shrink-0" />
              {sidebarOpen && <span className="text-sm">{label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm shrink-0">{user?.name.charAt(0)}</div>
            {sidebarOpen && <div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">{user?.name}</p><p className="text-xs text-white/60 truncate">{user?.email}</p></div>}
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 mt-1 rounded-xl hover:bg-red-500/20 text-white/80 hover:text-white transition-colors">
            <LogOut size={18} className="shrink-0" />{sidebarOpen && <span className="text-sm">Sair</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{NAV.find(n => n.id === activeTab)?.label}</h1>
            <p className="text-sm text-gray-500">24 de Maio de 2026</p>
          </div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /><span className="text-sm text-gray-500">Online</span></div>
        </header>

        <main className="p-6">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {STATS.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}><stat.icon size={22} /></div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{stat.change}</span>
                    </div>
                    <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Orders Table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-base font-bold text-gray-900">Pedidos Recentes</h2>
                  <button onClick={() => setActiveTab('orders')} className="text-sm text-primary font-medium hover:underline">Ver todos</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="bg-gray-50">{['Pedido','Cliente','Zona','Total','Status','Ações'].map(h=><th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-50">
                      {ORDERS.map(o => (
                        <tr key={o.id} className="hover:bg-gray-50">
                          <td className="px-5 py-3 font-mono font-bold text-primary text-xs">{o.id}</td>
                          <td className="px-5 py-3 font-medium">{o.client}</td>
                          <td className="px-5 py-3 text-gray-500">{o.zone}</td>
                          <td className="px-5 py-3 font-bold">{o.total.toLocaleString('pt-AO')} Kz</td>
                          <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[o.status]}`}>{o.status}</span></td>
                          <td className="px-5 py-3"><div className="flex gap-1"><button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Eye size={14} /></button><button className="p-1.5 rounded-lg hover:bg-green-50 text-green-500"><Check size={14} /></button><button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><X size={14} /></button></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Top Products */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
                <h2 className="text-base font-bold text-gray-900 mb-5">Produtos mais vendidos</h2>
                <div className="space-y-4">
                  {PRODUCTS.slice(0,5).map((p,i) => (
                    <div key={p.id} className="flex items-center gap-4">
                      <span className="text-gray-400 font-bold text-sm w-4">{i+1}</span>
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0"><p className="font-semibold text-gray-900 text-sm truncate">{p.name}</p><p className="text-xs text-gray-500">{p.origin}</p></div>
                      <span className="font-bold text-gray-900 text-sm shrink-0">{p.price.toLocaleString('pt-AO')} Kz</span>
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${((5-i)/5)*100}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Products */}
          {activeTab === 'products' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <div className="flex justify-between"><p className="text-gray-500 text-sm">{PRODUCTS.length} produtos</p>
                <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90"><Plus size={16}/>Adicionar</button></div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden"><div className="overflow-x-auto">
                <table className="w-full text-sm"><thead><tr className="bg-gray-50">{['Produto','Categoria','Origem','Preço','Stock','Rating','Ações'].map(h=><th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">{PRODUCTS.map(p=>(
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3"><div className="flex items-center gap-3"><img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover"/><span className="font-semibold text-gray-900">{p.name}</span></div></td>
                    <td className="px-5 py-3 text-gray-500">{p.category}</td>
                    <td className="px-5 py-3 text-gray-500">{p.origin}</td>
                    <td className="px-5 py-3 font-bold">{p.price.toLocaleString('pt-AO')} Kz/{p.unit}</td>
                    <td className="px-5 py-3"><span className={`font-semibold ${p.stock<30?'text-red-500':'text-green-600'}`}>{p.stock}</span></td>
                    <td className="px-5 py-3 text-yellow-500 font-bold">★ {p.rating}</td>
                    <td className="px-5 py-3"><div className="flex gap-1"><button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Edit2 size={14}/></button><button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14}/></button></div></td>
                  </tr>))}</tbody></table></div></div>
            </motion.div>
          )}

          {/* Orders */}
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden"><div className="overflow-x-auto">
                <table className="w-full text-sm"><thead><tr className="bg-gray-50">{['ID','Cliente','Zona','Data','Items','Total','Status','Ações'].map(h=><th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">{ORDERS.map(o=>(
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 font-mono font-bold text-primary text-xs">{o.id}</td>
                    <td className="px-5 py-3 font-medium">{o.client}</td>
                    <td className="px-5 py-3 text-gray-500">{o.zone}</td>
                    <td className="px-5 py-3 text-gray-500">{o.date}</td>
                    <td className="px-5 py-3 text-gray-500">{o.items}</td>
                    <td className="px-5 py-3 font-bold">{o.total.toLocaleString('pt-AO')} Kz</td>
                    <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[o.status]}`}>{o.status}</span></td>
                    <td className="px-5 py-3"><div className="flex gap-1"><button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Eye size={14}/></button><button className="p-1.5 rounded-lg hover:bg-green-50 text-green-500"><Check size={14}/></button></div></td>
                  </tr>))}</tbody></table></div></div>
            </motion.div>
          )}

          {(activeTab === 'customers' || activeTab === 'deliveries') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-7xl mb-6">{activeTab === 'customers' ? '👥' : '🚛'}</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Em desenvolvimento</h2>
              <p className="text-gray-500">Esta secção estará disponível em breve.</p>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
