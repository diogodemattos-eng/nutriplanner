/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ChatFlow from './components/ChatFlow';
import MealPlanDisplay from './components/MealPlanDisplay';
import { generateMealPlan } from './services/geminiService';
import { UserData } from './types';
import { Leaf, Sparkles, Loader2, AlertCircle, Key, CheckCircle2, Zap } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/card';

import { AuthProvider, useAuth, LoginScreen } from './components/AuthWrapper';
import { db, collection, addDoc, serverTimestamp, handleFirestoreError, OperationType } from './lib/firebase';

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

import MealHistory from './components/MealHistory';
import AdminDashboard from './components/AdminDashboard';

const ADMIN_EMAIL = "diogodemattos@gmail.com";

function AppContent() {
  const { user, loading: authLoading, signOut } = useAuth();
  
  // App Standalone
  const [view, setView] = useState<'chat' | 'loading' | 'result' | 'history' | 'admin'>(() => {
    return 'chat';
  });

  const isAdmin = user?.email === ADMIN_EMAIL;
  
  useEffect(() => {
    // Se o usuário deslogar, reseta a visualização para o início
    if (!user) {
      setView('chat');
    }
  }, [user]);

  const [userData, setUserData] = useState<UserData | null>(null);
  const [plan, setPlan] = useState<string>('');
  const [loadingMessage, setLoadingMessage] = useState('Analisando seu perfil...');

  const loadingMessages = [
    'Calculando sua Taxa Metabólica Basal...',
    'Ajustando o déficit calórico ideal...',
    'Selecionando alimentos práticos e saudáveis...',
    'Organizando sua lista de compras...',
    'Finalizando seu plano personalizado...',
  ];

  const [error, setError] = useState<string | null>(null);

  const startChat = () => {
    setView('chat');
    setError(null);
  };

  const handleComplete = async (data: UserData) => {
    console.log("Iniciando geração de cardápio para:", data.name);
    setUserData(data);
    setView('loading');
    setError(null);
    
    let msgIndex = 0;
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % loadingMessages.length;
      setLoadingMessage(loadingMessages[msgIndex]);
    }, 3000);

    try {
      const generatedPlan = await generateMealPlan(data);
      console.log("Cardápio gerado com sucesso");
      
      // Save to Firestore if user is logged in
      if (user) {
        try {
          await addDoc(collection(db, 'mealPlans'), {
            uid: user.uid,
            content: generatedPlan,
            userData: data,
            createdAt: serverTimestamp(),
          });
          console.log("Plano salvo no Firestore");
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.CREATE, 'mealPlans');
        }
      }

      setPlan(generatedPlan || '');
      setView('result');
    } catch (err: any) {
      console.error("Erro na geração:", err);
      if (err?.message === 'LIMITE_EXCEDIDO') {
        setError("O servidor está temporariamente ocupado. Por favor, aguarde 60 segundos e tente novamente.");
        setView('chat');
      } else {
        const errorMessage = err?.message || 'Ocorreu um erro inesperado ao gerar seu plano.';
        setError(errorMessage);
        setView('chat');
      }
    } finally {
      clearInterval(interval);
    }
  };

  const reset = () => {
    setView('chat');
    setUserData(null);
    setPlan('');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-light">
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 border-4 border-brand/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-brand rounded-full animate-spin"></div>
        </div>
        <p className="mt-6 font-serif text-2xl text-brand-dark animate-pulse">NutriPlanner</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-ink font-sans selection:bg-brand/30 selection:text-brand-dark">
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-brand-light to-surface"
            >
              {error && (
                <div className="max-w-2xl w-full mb-8 bg-red-50 border border-red-200 p-6 rounded-2xl flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <h3 className="font-serif text-xl text-red-900 mb-1">Ops! Ocorreu um erro</h3>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              )}
              
              {!user ? (
                <div className="premium-card max-w-md w-full text-center">
                  <h1 className="text-4xl mb-6">Bem-vindo(a)</h1>
                  <p className="text-gray-600 mb-8">Para gerar seu cardápio personalizado, precisamos identificar você.</p>
                  <LoginScreen />
                </div>
              ) : (
                <div className="w-full max-w-xl">
                  <header className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
                    <div className="flex items-center gap-2">
                       <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand/20">
                          <Leaf className="w-6 h-6" />
                       </div>
                       <span className="font-serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-dark to-brand">NutriPlanner</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {isAdmin && (
                        <Button 
                          variant="ghost" 
                          onClick={() => setView('admin')} 
                          className="text-brand-dark hover:bg-brand-light flex items-center gap-2"
                        >
                          <Zap className="w-5 h-5" /> Painel Admin
                        </Button>
                      )}
                      <Button variant="ghost" onClick={signOut} className="text-gray-500 hover:text-red-500">
                        Sair
                      </Button>
                    </div>
                  </header>
                  <ChatFlow onComplete={handleComplete} />
                </div>
              )}
            </motion.div>
          )}

          {view === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminDashboard onBack={() => setView('chat')} />
            </motion.div>
          )}

          {view === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-white"
            >
              <div className="relative mb-12">
                <div className="w-32 h-32 border-4 border-brand/10 border-t-brand rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-brand animate-pulse" />
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl mb-4 font-serif text-brand-dark">
                {loadingMessage}
              </h2>
              <p className="text-gray-400 font-medium tracking-widest uppercase text-xs">
                Criando algo exclusivo para você
              </p>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="min-h-screen"
            >
              <MealPlanDisplay 
                plan={plan} 
                onReset={reset} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

