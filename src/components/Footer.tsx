import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block flex items-center justify-start mb-2">
              <img src="/logoLar.JPG" alt="Da Terra ao Lar" className="h-24 w-auto object-contain mix-blend-multiply brightness-110" />
            </Link>
            <p className="text-primary-100 text-sm mt-4 leading-relaxed opacity-90">
              Produtos frescos do campo até sua casa. Conectando produtores do Huambo e Benguela aos consumidores em Luanda.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Links Rápidos</h4>
            <ul className="space-y-3 opacity-90">
              <li><Link to="/sobre" className="hover:text-secondary transition-colors text-sm">Sobre Nós</Link></li>
              <li><Link to="/produtos" className="hover:text-secondary transition-colors text-sm">Nossos Produtos</Link></li>
              <li><Link to="/produtores" className="hover:text-secondary transition-colors text-sm">Para Produtores</Link></li>
              <li><Link to="/blog" className="hover:text-secondary transition-colors text-sm">Blog & Dicas</Link></li>
              <li><Link to="/contato" className="hover:text-secondary transition-colors text-sm">Contato</Link></li>
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Categorias</h4>
            <ul className="space-y-3 opacity-90">
              <li><Link to="/categoria/frutas" className="hover:text-secondary transition-colors text-sm">Frutas Frescas</Link></li>
              <li><Link to="/categoria/legumes" className="hover:text-secondary transition-colors text-sm">Legumes</Link></li>
              <li><Link to="/categoria/tuberculos" className="hover:text-secondary transition-colors text-sm">Tubérculos</Link></li>
              <li><Link to="/categoria/organicos" className="hover:text-secondary transition-colors text-sm">Produtos Orgânicos</Link></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Fale Conosco</h4>
            <ul className="space-y-4 opacity-90">
              <li className="flex items-start gap-3">
                <MapPin className="shrink-0 mt-1" size={20} />
                <span className="text-sm">Talatona, Luanda<br />Angola</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0" size={20} />
                <span className="text-sm">+244 923 000 000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0" size={20} />
                <span className="text-sm">contato@daterraolar.co.ao</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Da Terra ao Lar. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link to="/privacidade" className="hover:text-white">Política de Privacidade</Link>
            <Link to="/termos" className="hover:text-white">Termos de Serviço</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
