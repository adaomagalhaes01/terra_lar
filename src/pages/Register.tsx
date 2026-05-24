import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

interface RegisterForm { name: string; email: string; password: string; confirm: string; }

export default function Register() {
  const { register: registerUser } = useAuth();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    await registerUser(data.name, data.email, data.password);
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-primary via-primary to-tertiary p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 flex flex-col h-full">
          <Link to="/" className="flex items-center gap-3 mb-16">
            <img src="/logoLar.JPG" alt="Da Terra ao Lar" className="h-14 w-auto object-contain rounded-md" />
          </Link>
          <div>
            <h1 className="text-5xl font-bold text-white leading-tight mb-6">Junte-se a nós!</h1>
            <p className="text-white/80 text-lg leading-relaxed mb-12">Aceda a produtos frescos do campo, directo ao seu lar. Registe-se e faça o seu primeiro pedido hoje.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: '10k+', l: 'Clientes Felizes' },
                { v: '50+', l: 'Produtores Parceiros' },
                { v: '200+', l: 'Produtos Frescos' },
                { v: '13', l: 'Zonas de Entrega' },
              ].map(s => (
                <div key={s.l} className="bg-white/10 backdrop-blur rounded-2xl p-4 text-white">
                  <p className="text-3xl font-bold">{s.v}</p>
                  <p className="text-sm text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Criar conta grátis</h2>
            <p className="text-gray-500">Já tem conta? <Link to="/login" className="text-primary font-semibold hover:underline">Entrar</Link></p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Nome Completo</label>
              <input {...register('name', { required: 'Nome é obrigatório' })} placeholder="João Silva"
                className={`w-full border-2 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-sm ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
              <input {...register('email', { required: 'Email é obrigatório', pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' } })} type="email" placeholder="seu@email.com"
                className={`w-full border-2 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-sm ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Senha</label>
              <div className="relative">
                <input {...register('password', { required: 'Senha obrigatória', minLength: { value: 6, message: 'Mínimo 6 caracteres' } })} type={showPass ? 'text' : 'password'} placeholder="••••••••"
                  className={`w-full border-2 rounded-2xl px-5 py-4 pr-12 focus:outline-none focus:border-primary transition-all text-sm ${errors.password ? 'border-red-400' : 'border-gray-200'}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Confirmar Senha</label>
              <input {...register('confirm', { required: 'Confirme a senha', validate: v => v === watch('password') || 'As senhas não coincidem' })} type="password" placeholder="••••••••"
                className={`w-full border-2 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-sm ${errors.confirm ? 'border-red-400' : 'border-gray-200'}`} />
              {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm.message}</p>}
            </div>

            <p className="text-xs text-gray-500">Ao registar-se, concorda com os nossos <Link to="/termos" className="text-primary hover:underline">Termos de Serviço</Link> e <Link to="/privacidade" className="text-primary hover:underline">Política de Privacidade</Link>.</p>

            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors flex items-center justify-center">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Criar conta'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
