import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

interface LoginForm { email: string; password: string; }

export default function Login() {
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError('');
    const ok = await login(data.email, data.password);
    setLoading(false);
    if (ok) navigate('/');
    else setError('Email ou senha incorretos. Tente: admin@daterra.ao / admin123');
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-primary p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 mb-16">
            <img src="/logoLar.JPG" alt="Da Terra ao Lar" className="h-14 w-auto object-contain rounded-md" />
          </Link>
          <div className="flex-1">
            <h1 className="text-5xl font-bold text-white leading-tight mb-6">Bem-vindo de volta!</h1>
            <p className="text-white/80 text-lg leading-relaxed mb-10">Acesse sua conta para gerenciar pedidos, rastrear entregas e muito mais.</p>
          </div>
          <div className="space-y-4 mt-auto">
            {['🍅 Tomate fresco do Huambo', '🥕 Cenoura orgânica de Benguela', '🍌 Banana pão disponível agora'].map(t => (
              <div key={t} className="flex items-center gap-3 text-white/90 text-sm"><span>{t}</span></div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Entrar na sua conta</h2>
            <p className="text-gray-500">Não tem conta? <Link to="/registro" className="text-primary font-semibold hover:underline">Criar conta grátis</Link></p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
              <input {...register('email', { required: 'Email é obrigatório' })} type="email" placeholder="seu@email.com"
                className={`w-full border-2 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-sm ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Senha</label>
              <div className="relative">
                <input {...register('password', { required: 'Senha é obrigatória' })} type={showPass ? 'text' : 'password'} placeholder="••••••••"
                  className={`w-full border-2 rounded-2xl px-5 py-4 pr-12 focus:outline-none focus:border-primary transition-all text-sm ${errors.password ? 'border-red-400' : 'border-gray-200'}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex justify-end">
              <button type="button" className="text-sm text-primary hover:underline">Esqueceu a senha?</button>
            </div>

            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Entrar'}
            </motion.button>
          </form>

          <div className="mt-8 p-4 bg-gray-50 rounded-2xl text-sm text-gray-600 text-center">
            <p className="font-semibold mb-1">Credenciais de demo:</p>
            <p>Admin: <span className="font-mono text-primary">admin@daterra.ao</span> / <span className="font-mono text-primary">admin123</span></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
