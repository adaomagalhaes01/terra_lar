export const PRODUCTS = [
  { id: 1, name: 'Tomate', origin: 'Huambo', price: 50, unit: 'unidade', rating: 4.8, reviews: 124, category: 'Legumes', stock: 50, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/tomato.png', badge: 'Destaque' },
  { id: 2, name: 'Batata', origin: 'Benguela', price: 50, unit: 'unidade', rating: 4.5, reviews: 98, category: 'Tubérculos', stock: 120, season: 'Cacimbo', image: 'https://spoonacular.com/cdn/ingredients_500x500/potatoes-yukon-gold.png', badge: '' },
  { id: 3, name: 'Cebola', origin: 'Huambo', price: 50, unit: 'unidade', rating: 4.6, reviews: 76, category: 'Legumes', stock: 80, season: 'Cacimbo', image: 'https://spoonacular.com/cdn/ingredients_500x500/brown-onion.png', badge: '' },
  { id: 4, name: 'Banana', origin: 'Benguela', price: 100, unit: 'unidade', rating: 4.9, reviews: 210, category: 'Frutas', stock: 40, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/bananas.jpg', badge: 'Top Vendas' },
  { id: 5, name: 'Manga', origin: 'Benguela', price: 150, unit: 'unidade', rating: 4.7, reviews: 155, category: 'Frutas', stock: 65, season: 'Chuva', image: 'https://spoonacular.com/cdn/ingredients_500x500/mango.jpg', badge: 'Promoção' },
  { id: 6, name: 'Cenoura', origin: 'Huambo', price: 50, unit: 'unidade', rating: 4.4, reviews: 88, category: 'Legumes', stock: 90, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/sliced-carrot.png', badge: '' },
  { id: 7, name: 'Alface', origin: 'Luanda', price: 200, unit: 'unidade', rating: 4.3, reviews: 45, category: 'Verduras', stock: 30, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/iceberg-lettuce.jpg', badge: '' },
  { id: 8, name: 'Feijão', origin: 'Huambo', price: 300, unit: 'unidade', rating: 4.8, reviews: 200, category: 'Grãos', stock: 100, season: 'Cacimbo', image: 'https://spoonacular.com/cdn/ingredients_500x500/kidney-beans.jpg', badge: 'Orgânico' },
  { id: 9, name: 'Couve', origin: 'Huambo', price: 100, unit: 'unidade', rating: 4.2, reviews: 33, category: 'Verduras', stock: 25, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/cabbage.jpg', badge: '' },
  { id: 10, name: 'Mandioca', origin: 'Benguela', price: 150, unit: 'unidade', rating: 4.6, reviews: 112, category: 'Tubérculos', stock: 200, season: 'Chuva', image: 'https://spoonacular.com/cdn/ingredients_500x500/cassava.jpg', badge: '' },
  { id: 11, name: 'Abacate', origin: 'Huambo', price: 250, unit: 'unidade', rating: 4.9, reviews: 180, category: 'Frutas', stock: 55, season: 'Chuva', image: 'https://spoonacular.com/cdn/ingredients_500x500/avocado.jpg', badge: 'Novo' },
  { id: 12, name: 'Milho', origin: 'Huambo', price: 100, unit: 'unidade', rating: 4.5, reviews: 67, category: 'Grãos', stock: 30, season: 'Chuva', image: 'https://spoonacular.com/cdn/ingredients_500x500/corn.png', badge: '' },
  { id: 13, name: 'Laranja', origin: 'Kwanza Sul', price: 100, unit: 'unidade', rating: 4.6, reviews: 54, category: 'Frutas', stock: 80, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/orange.png', badge: '' },
  { id: 14, name: 'Pimento', origin: 'Huambo', price: 150, unit: 'unidade', rating: 4.7, reviews: 42, category: 'Legumes', stock: 40, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/red-bell-pepper.png', badge: '' },
  { id: 15, name: 'Amendoim', origin: 'Malanje', price: 200, unit: 'unidade', rating: 4.8, reviews: 90, category: 'Grãos', stock: 60, season: 'Cacimbo', image: 'https://spoonacular.com/cdn/ingredients_500x500/peanuts.png', badge: 'Novo' },
  { id: 16, name: 'Limão', origin: 'Benguela', price: 50, unit: 'unidade', rating: 4.5, reviews: 66, category: 'Frutas', stock: 45, season: 'Ambas', image: 'https://spoonacular.com/cdn/ingredients_500x500/lemon.png', badge: '' }
];

export const CATEGORIES = [
  { name: 'Todos', icon: '🛒', color: 'bg-gray-100', text: 'text-gray-700' },
  { name: 'Frutas', icon: '🍎', color: 'bg-red-100', text: 'text-red-600' },
  { name: 'Legumes', icon: '🥕', color: 'bg-orange-100', text: 'text-orange-600' },
  { name: 'Verduras', icon: '🥬', color: 'bg-green-100', text: 'text-green-600' },
  { name: 'Tubérculos', icon: '🥔', color: 'bg-amber-100', text: 'text-amber-600' },
  { name: 'Grãos', icon: '🌾', color: 'bg-yellow-100', text: 'text-yellow-600' },
  { name: 'Hortaliças', icon: '🌿', color: 'bg-teal-100', text: 'text-teal-600' },
  { name: 'Orgânicos', icon: '🌱', color: 'bg-emerald-100', text: 'text-emerald-600' },
];

export const DELIVERY_ZONES = [
  { name: 'Talatona', distance: 0, price: 0, time: 0 },
  { name: 'Benfica', distance: 12, price: 3500, time: 35 },
  { name: 'Camama', distance: 8, price: 2800, time: 25 },
  { name: 'Viana', distance: 22, price: 5500, time: 55 },
  { name: 'Kilamba', distance: 18, price: 4500, time: 45 },
  { name: 'Maianga', distance: 25, price: 6000, time: 65 },
  { name: 'Cacuaco', distance: 35, price: 8000, time: 80 },
  { name: 'Samba', distance: 15, price: 4000, time: 40 },
  { name: 'Rocha Pinto', distance: 20, price: 5000, time: 50 },
  { name: 'Patriota', distance: 10, price: 3000, time: 30 },
  { name: 'Morro Bento', distance: 14, price: 3800, time: 38 },
  { name: 'Golf', distance: 5, price: 2000, time: 20 },
  { name: 'Cassenda', distance: 28, price: 6500, time: 70 },
];

export const ORDERS = [
  { id: '#DTL-001', client: 'Maria Santos', zone: 'Benfica', total: 18500, status: 'Entregue', date: '2026-05-20', items: 4 },
  { id: '#DTL-002', client: 'António Pereira', zone: 'Viana', total: 32000, status: 'Em trânsito', date: '2026-05-21', items: 7 },
  { id: '#DTL-003', client: 'Rosa Lopes', zone: 'Kilamba', total: 12000, status: 'Preparando', date: '2026-05-22', items: 2 },
  { id: '#DTL-004', client: 'Carlos Mendes', zone: 'Maianga', total: 45000, status: 'Pendente', date: '2026-05-23', items: 10 },
  { id: '#DTL-005', client: 'Ana Ferreira', zone: 'Patriota', total: 9500, status: 'Entregue', date: '2026-05-22', items: 3 },
  { id: '#DTL-006', client: 'Paulo Neto', zone: 'Camama', total: 27000, status: 'Em trânsito', date: '2026-05-24', items: 6 },
];
