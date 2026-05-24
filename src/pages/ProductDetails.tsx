import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Leaf, ShieldCheck, Star, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = PRODUCTS.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
        <button onClick={() => navigate(-1)} className="text-[#38a169] hover:underline">
          Voltar
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price, unit: product.unit, image: product.image, origin: product.origin });
  };

  return (
    <div className="bg-[#f9fafb] min-h-screen py-12">
      <div className="container mx-auto px-4">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-500 hover:text-[#38a169] mb-8 font-medium transition-colors">
          <ArrowLeft size={20} /> Voltar
        </button>

        <div className="bg-white rounded-[2rem] p-6 md:p-12 shadow-sm border border-gray-100 grid md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative bg-gray-50/50 rounded-[1.5rem] flex items-center justify-center p-8 border border-gray-100">
            <img src={product.image} alt={product.name} className="w-full max-w-[250px] md:max-w-[300px] h-[250px] md:h-[350px] object-contain mix-blend-multiply drop-shadow-md" />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#8dc63f] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#dcfce3] text-[#38a169] px-3 py-1 rounded-full text-xs font-bold">
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-gray-500">
                <Star size={14} className="text-yellow-400 fill-current" /> {product.rating} ({product.reviews} avaliações)
              </span>
            </div>

            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-lg text-gray-500 mb-6 flex items-center gap-2">
              <Leaf size={18} className="text-[#8dc63f]" /> Origem: <span className="font-semibold text-gray-700">{product.origin}</span>
            </p>

            <div className="text-3xl font-bold text-[#38a169] mb-8">
              {product.price.toLocaleString('pt-AO')} <span className="text-lg text-gray-400 font-medium">Kz / {product.unit}</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.name} diretamente do campo para a sua casa. Os nossos produtos são selecionados rigorosamente para garantir a máxima qualidade e frescura. Cultivado com cuidado pelos produtores parceiros na região do {product.origin}. Recomendado para a época de {product.season}.
            </p>

            <div className="mt-auto space-y-4">
              <button onClick={handleAddToCart} className="w-full bg-[#38a169] hover:bg-[#38a169]/90 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-colors">
                <ShoppingCart size={22} /> Adicionar ao Carrinho
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-[#dcfce3] rounded-full flex items-center justify-center text-[#38a169]">
                    <ShieldCheck size={20} />
                 </div>
                 <span className="text-sm font-medium text-gray-700">Qualidade 100%</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-[#fef9c3] rounded-full flex items-center justify-center text-yellow-600">
                    <Truck size={20} />
                 </div>
                 <span className="text-sm font-medium text-gray-700">Entrega rápida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
