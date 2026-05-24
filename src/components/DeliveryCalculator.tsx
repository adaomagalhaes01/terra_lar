import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Truck, Clock, Calculator } from 'lucide-react';
import { DELIVERY_ZONES } from '../data/mockData';

export default function DeliveryCalculator() {
  const [selectedZone, setSelectedZone] = useState<typeof DELIVERY_ZONES[0] | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = async (zone: typeof DELIVERY_ZONES[0]) => {
    setIsCalculating(true);
    setSelectedZone(null);
    await new Promise(r => setTimeout(r, 800));
    setSelectedZone(zone);
    setIsCalculating(false);
  };

  return (
    <section className="py-24 bg-[#f9fafb]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-4">Logística Inteligente</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Calcule a sua Entrega</h2>
          <p className="text-gray-600">Selecione o seu bairro em Luanda e calcule automaticamente o custo e tempo de entrega desde o Talatona.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin size={20} className="text-primary" />Selecione o seu bairro
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {DELIVERY_ZONES.filter(z => z.name !== 'Talatona').map(zone => (
                <motion.button key={zone.name} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => handleCalculate(zone)}
                  className={`p-3 rounded-xl text-sm font-medium border-2 transition-all text-left ${selectedZone?.name === zone.name ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-700 hover:border-primary hover:text-primary bg-white'}`}>
                  {zone.name}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calculator size={20} className="text-secondary" />Resultado do Cálculo
            </h3>
            <AnimatePresence mode="wait">
              {isCalculating ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-gray-500 font-medium">A calcular...</p>
                </motion.div>
              ) : selectedZone ? (
                <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="text-center">
                      <div className="w-3 h-3 rounded-full bg-secondary mx-auto mb-2" />
                      <p className="font-bold text-gray-900 text-sm">Talatona</p>
                    </div>
                    <div className="flex-1 px-4">
                      <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="flex justify-center">
                        <Truck size={20} className="text-primary" />
                      </motion.div>
                      <div className="w-full h-0.5 bg-gradient-to-r from-secondary to-primary rounded-full mt-1" />
                    </div>
                    <div className="text-center">
                      <div className="w-3 h-3 rounded-full bg-primary mx-auto mb-2" />
                      <p className="font-bold text-gray-900 text-sm">{selectedZone.name}</p>
                    </div>
                  </div>
                  <div className="flex justify-between p-4 bg-blue-50 rounded-xl">
                    <span className="flex items-center gap-2 text-blue-700 font-medium"><MapPin size={16}/>Distância</span>
                    <span className="font-bold text-blue-900">{selectedZone.distance} km</span>
                  </div>
                  <div className="flex justify-between p-4 bg-orange-50 rounded-xl">
                    <span className="flex items-center gap-2 text-orange-700 font-medium"><Clock size={16}/>Tempo</span>
                    <span className="font-bold text-orange-900">~{selectedZone.time} min</span>
                  </div>
                  <div className="flex justify-between p-4 bg-green-50 rounded-xl">
                    <span className="flex items-center gap-2 text-primary font-medium"><Truck size={16}/>Entrega</span>
                    <span className="font-bold text-primary text-lg">{selectedZone.price.toLocaleString('pt-AO')} Kz</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-10">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-4xl">📍</div>
                  <p className="text-gray-500">Selecione o seu bairro para calcular a entrega.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
