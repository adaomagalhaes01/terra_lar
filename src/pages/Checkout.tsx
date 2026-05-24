import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { DELIVERY_ZONES } from '../data/mockData';
import { Check, ChevronRight, Upload, CreditCard, Smartphone, Banknote, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';

const STEPS = ['Dados', 'Entrega', 'Pagamento', 'Comprovante'];

const PAYMENT_METHODS = [
  { id: 'transfer', label: 'Transferência Bancária', icon: <CreditCard size={20} />, info: 'BAI · IBAN: AO06 0040 0000 0001 2345 1013 4' },
  { id: 'multicaixa', label: 'Multicaixa Express', icon: <Smartphone size={20} />, info: 'Enviar para: 923 000 000' },
  { id: 'unitel', label: 'Unitel Money', icon: <Smartphone size={20} />, info: 'Enviar para: 923 000 000' },
  { id: 'afrimoney', label: 'Afrimoney', icon: <Smartphone size={20} />, info: 'Enviar para: 923 000 000' },
  { id: 'cod', label: 'Pagamento na Entrega', icon: <Banknote size={20} />, info: 'Pague em dinheiro ao entregador.' },
];

function useDropzoneArea(onFile: (f: File) => void) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [], 'application/pdf': [] },
    maxFiles: 1,
    onDrop: (files) => { if (files[0]) onFile(files[0]); },
  });
  return { getRootProps, getInputProps, isDragActive };
}

export default function Checkout() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedZone, setSelectedZone] = useState<typeof DELIVERY_ZONES[0] | null>(null);
  const [deliveryType, setDeliveryType] = useState<'normal' | 'express'>('normal');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { items, total, clearCart } = useCart();
  const { register } = useForm();
  const navigate = useNavigate();

  const onFile = useCallback((file: File) => {
    setProofFile(file);
    if (file.type.startsWith('image/')) setPreviewUrl(URL.createObjectURL(file));
    else setPreviewUrl(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzoneArea(onFile);

  const deliveryFee = selectedZone ? (deliveryType === 'express' ? selectedZone.price * 1.5 : selectedZone.price) : 0;
  const grandTotal = total + deliveryFee;

  const placeOrder = async () => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    clearCart();
    setOrderPlaced(true);
    setIsLoading(false);
  };

  if (orderPlaced) return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl p-12 text-center max-w-md w-full shadow-float">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
          className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <Check size={48} strokeWidth={3} />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Pedido Confirmado!</h2>
        <p className="text-gray-500 mb-8">O seu pedido foi recebido com sucesso. Em breve entraremos em contacto para confirmar a entrega.</p>
        <div className="bg-primary/5 rounded-2xl p-4 mb-8 text-left space-y-2">
          <div className="flex justify-between text-sm"><span className="text-gray-500">Zona de entrega</span><span className="font-bold">{selectedZone?.name}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Total pago</span><span className="font-bold text-primary">{grandTotal.toLocaleString('pt-AO')} Kz</span></div>
        </div>
        <button onClick={() => navigate('/')} className="w-full bg-primary text-white py-4 rounded-2xl font-bold">Voltar ao Início</button>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Finalizar Pedido</h1>

        {/* Steps Indicator */}
        <div className="flex items-center mb-10">
          {STEPS.map((step, i) => (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className={`flex items-center gap-2 shrink-0 ${i <= currentStep ? 'text-primary' : 'text-gray-400'}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 ${i < currentStep ? 'bg-primary border-primary text-white' : i === currentStep ? 'border-primary text-primary bg-primary/10' : 'border-gray-200 bg-white text-gray-400'}`}>
                  {i < currentStep ? <Check size={16} /> : i + 1}
                </div>
                <span className="hidden sm:inline text-sm font-medium">{step}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 ${i < currentStep ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 0: Customer Data */}
              {currentStep === 0 && (
                <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">Dados do Cliente</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Nome Completo</label>
                      <input {...register('name', { required: true })} placeholder="João Silva"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Telefone</label>
                      <input {...register('phone', { required: true })} placeholder="+244 9XX XXX XXX"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                      <input {...register('email')} type="email" placeholder="joao@email.com"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Endereço Completo</label>
                      <input {...register('address', { required: true })} placeholder="Rua, nº, bairro..."
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Zona / Bairro</label>
                      <select {...register('zone', { required: true })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm bg-white"
                        onChange={e => setSelectedZone(DELIVERY_ZONES.find(z => z.name === e.target.value) || null)}>
                        <option value="">Selecione o seu bairro</option>
                        {DELIVERY_ZONES.map(z => <option key={z.name} value={z.name}>{z.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <button onClick={() => setCurrentStep(1)}
                    className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                    Próximo <ChevronRight size={20} />
                  </button>
                </motion.div>
              )}

              {/* Step 1: Delivery */}
              {currentStep === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">Método de Entrega</h2>
                  <div className="space-y-4">
                    <label className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${deliveryType === 'normal' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="delivery" value="normal" checked={deliveryType === 'normal'} onChange={() => setDeliveryType('normal')} className="accent-primary scale-125" />
                      <Truck size={24} className={deliveryType === 'normal' ? 'text-primary' : 'text-gray-400'} />
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">Entrega Normal</p>
                        <p className="text-sm text-gray-500">Prazo estimado: 45–90 min</p>
                      </div>
                      <span className={`font-bold ${deliveryType === 'normal' ? 'text-primary' : 'text-gray-600'}`}>
                        {selectedZone ? `${selectedZone.price.toLocaleString('pt-AO')} Kz` : 'Selecione a zona'}
                      </span>
                    </label>
                    <label className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${deliveryType === 'express' ? 'border-secondary bg-secondary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="delivery" value="express" checked={deliveryType === 'express'} onChange={() => setDeliveryType('express')} className="accent-secondary scale-125" />
                      <span className="text-2xl">⚡</span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">Entrega Express</p>
                        <p className="text-sm text-gray-500">Prazo estimado: 20–40 min</p>
                      </div>
                      <span className={`font-bold ${deliveryType === 'express' ? 'text-secondary' : 'text-gray-600'}`}>
                        {selectedZone ? `${(selectedZone.price * 1.5).toLocaleString('pt-AO')} Kz` : 'Selecione a zona'}
                      </span>
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setCurrentStep(0)} className="flex-1 border-2 border-gray-200 text-gray-600 py-4 rounded-2xl font-bold hover:border-gray-300 transition-colors">Voltar</button>
                    <button onClick={() => setCurrentStep(2)} className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">Próximo <ChevronRight size={20} /></button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft space-y-5">
                  <h2 className="text-xl font-bold text-gray-900">Método de Pagamento</h2>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map(pm => (
                      <label key={pm.id} className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === pm.id ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                        <input type="radio" name="payment" value={pm.id} checked={paymentMethod === pm.id} onChange={() => setPaymentMethod(pm.id)} className="accent-primary scale-125" />
                        <span className={`${paymentMethod === pm.id ? 'text-primary' : 'text-gray-400'}`}>{pm.icon}</span>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-sm">{pm.label}</p>
                          <p className="text-xs text-gray-500">{pm.info}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setCurrentStep(1)} className="flex-1 border-2 border-gray-200 text-gray-600 py-4 rounded-2xl font-bold hover:border-gray-300 transition-colors">Voltar</button>
                    <button onClick={() => setCurrentStep(3)} disabled={!paymentMethod} className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Próximo <ChevronRight size={20} /></button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Proof Upload */}
              {currentStep === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-soft space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">Comprovante de Pagamento</h2>
                  <p className="text-sm text-gray-500">{paymentMethod === 'cod' ? 'Não é necessário enviar comprovante. Pague na entrega.' : 'Envie o comprovante da sua transferência ou pagamento.'}</p>

                  {paymentMethod !== 'cod' && (
                    <div {...getRootProps()}
                      className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-primary/50 hover:bg-gray-50'}`}>
                      <input {...getInputProps()} />
                      {proofFile ? (
                        <div className="space-y-3">
                          {previewUrl ? (
                            <img src={previewUrl} alt="Preview" className="w-32 h-32 object-cover rounded-xl mx-auto" />
                          ) : (
                            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto"><Upload size={28} className="text-primary" /></div>
                          )}
                          <p className="font-medium text-gray-900">{proofFile.name}</p>
                          <p className="text-sm text-primary">Ficheiro carregado com sucesso!</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto"><Upload size={28} className="text-gray-400" /></div>
                          <p className="font-medium text-gray-700">Arraste & solte aqui</p>
                          <p className="text-sm text-gray-500">ou clique para selecionar imagem ou PDF</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button onClick={() => setCurrentStep(2)} className="flex-1 border-2 border-gray-200 text-gray-600 py-4 rounded-2xl font-bold hover:border-gray-300 transition-colors">Voltar</button>
                    <motion.button onClick={placeOrder} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={isLoading}
                      className="flex-2 flex-grow bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                      {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Check size={20} />Confirmar Pedido</>}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-5">Resumo do Pedido</h3>
              <div className="space-y-3 mb-5 max-h-52 overflow-y-auto">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">x{item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900 shrink-0">{(item.price * item.quantity).toLocaleString('pt-AO')} Kz</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span><span className="font-medium text-gray-800">{total.toLocaleString('pt-AO')} Kz</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Entrega</span>
                  <span className="font-medium text-gray-800">{deliveryFee > 0 ? `${deliveryFee.toLocaleString('pt-AO')} Kz` : '—'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-primary">{grandTotal.toLocaleString('pt-AO')} Kz</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
