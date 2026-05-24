import DeliveryCalculator from '../components/DeliveryCalculator';
import { motion } from 'framer-motion';
import { Truck, Clock, MapPin, Phone } from 'lucide-react';

export default function DeliveryPage() {
  return (
    <div className="bg-[#f9fafb] min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-sm font-medium mb-4">Logística Inteligente</span>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Sistema de Entrega</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">Calculamos automaticamente o custo e tempo de entrega desde o nosso armazém no Talatona até ao seu bairro.</p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Truck, title: 'Entrega Normal', desc: 'Prazo de 45–90 minutos dentro de Luanda. Taxa calculada por distância.', color: 'bg-primary/10 text-primary' },
              { icon: Clock, title: 'Entrega Express', desc: 'Receba em 20–40 minutos. Disponível nas zonas mais próximas do Talatona.', color: 'bg-secondary/10 text-secondary' },
              { icon: MapPin, title: '13 Zonas Cobertas', desc: 'Entregamos em Benfica, Viana, Camama, Kilamba, Maianga e mais.', color: 'bg-blue-100 text-blue-600' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-center p-6 rounded-2xl border border-gray-100">
                <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}><Icon size={26} /></div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <DeliveryCalculator />

      {/* Contact */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Dúvidas sobre a entrega?</h2>
          <p className="text-gray-500 mb-6">A nossa equipa está disponível para ajudar.</p>
          <a href="tel:+244923000000" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors">
            <Phone size={20} />+244 923 000 000
          </a>
        </div>
      </section>
    </div>
  );
}
