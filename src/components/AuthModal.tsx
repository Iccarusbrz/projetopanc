import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Mail, User, AlertCircle, Loader2 } from 'lucide-react';
import { loginWithEmail, signUpWithEmail } from '../lib/auth';
import { LgpdModal, TermosModal } from './LegalModal';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [termosOpen, setTermosOpen] = useState(false);
  const [lgpdOpen, setLgpdOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await loginWithEmail(email, password);
      } else {
        if (!fullName) throw new Error("O nome é obrigatório para o cadastro.");
        if (!acceptTerms) throw new Error("Você precisa aceitar os Termos de Uso e Política de Privacidade para se cadastrar.");
        await signUpWithEmail(email, password, fullName);
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro ao tentar autenticar.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="bg-paper border-4 border-ink max-w-md w-full relative shadow-[12px_12px_0px_rgba(34,197,94,1)] overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 shadow-[2px_2px_0px_rgba(255,255,255,0.5)]">
              <X size={20} />
            </button>

            <div className="bg-neon-green border-b-4 border-ink p-8 text-center">
              <Lock size={48} className="mx-auto text-ink mb-4" />
              <h2 className="text-3xl font-black uppercase text-ink leading-tight">
                {isLogin ? 'Passaporte PANC' : 'Criar Passaporte'}
              </h2>
              <p className="text-emerald-900 font-bold text-sm mt-2">
                {isLogin ? 'Acesse seu perfil e conquistas.' : 'Registre-se para salvar seu progresso na nuvem.'}
              </p>
            </div>

            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-xs font-black uppercase text-terra-600 mb-1">Nome Completo</label>
                    <div className="relative">
                      <User size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-terra-400 pointer-events-none" />
                      <input 
                        type="text" 
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border-2 border-ink bg-white font-bold text-ink focus:outline-none focus:border-neon-green"
                        placeholder="Como quer ser chamado?"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-black uppercase text-terra-600 mb-1">E-mail</label>
                  <div className="relative">
                    <Mail size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-terra-400 pointer-events-none" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border-2 border-ink bg-white font-bold text-ink focus:outline-none focus:border-neon-green"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-terra-600 mb-1">Senha</label>
                  <div className="relative">
                    <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-terra-400 pointer-events-none" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border-2 border-ink bg-white font-bold text-ink focus:outline-none focus:border-neon-green"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {!isLogin && (
                  <div className="flex items-start gap-2 pt-2 pb-1">
                    <input 
                      id="accept-terms" 
                      type="checkbox" 
                      required
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-1 border-2 border-ink h-4 w-4 text-neon-green focus:ring-neon-green cursor-pointer shrink-0"
                    />
                    <label htmlFor="accept-terms" className="text-xs text-terra-600 font-bold select-none cursor-pointer leading-tight">
                      Declaro que li e aceito os{' '}
                      <button 
                        type="button" 
                        onClick={() => setTermosOpen(true)} 
                        className="text-neon-blue font-black underline hover:text-ink cursor-pointer bg-transparent border-none p-0 inline text-xs uppercase"
                      >
                        Termos de Uso
                      </button>{' '}
                      e a{' '}
                      <button 
                        type="button" 
                        onClick={() => setLgpdOpen(true)} 
                        className="text-neon-blue font-black underline hover:text-ink cursor-pointer bg-transparent border-none p-0 inline text-xs uppercase"
                      >
                        Política de Privacidade
                      </button>.
                    </label>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-3 flex items-start gap-3">
                    <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
                    <p className="text-red-800 text-sm font-bold">{error}</p>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-ink text-white font-black uppercase text-lg border-2 border-transparent hover:bg-white hover:text-ink hover:border-ink transition-colors mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={24} /> : (isLogin ? 'Entrar' : 'Cadastrar')}
                </button>
              </form>

              <div className="mt-8 text-center border-t-2 border-dashed border-terra-200 pt-6">
                <p className="text-terra-600 text-sm font-bold">
                  {isLogin ? 'Ainda não tem um Passaporte?' : 'Já tem um Passaporte?'}
                </p>
                <button 
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError(null);
                  }} 
                  className="mt-2 text-neon-blue font-black uppercase underline hover:text-ink transition-colors"
                >
                  {isLogin ? 'Criar minha conta agora' : 'Fazer login'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      <TermosModal isOpen={termosOpen} onClose={() => setTermosOpen(false)} />
      <LgpdModal isOpen={lgpdOpen} onClose={() => setLgpdOpen(false)} />
    </>
  );
};

