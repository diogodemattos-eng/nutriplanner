import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider, signInWithPopup, onAuthStateChanged, User, db, doc, getDoc, setDoc, serverTimestamp } from '../lib/firebase';
import { Button } from './ui/button';
import { LogIn, Loader2 } from 'lucide-react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Ensure user exists in Firestore
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid: user.uid,
              name: user.displayName,
              email: user.email,
              createdAt: serverTimestamp(),
            });
          }
          setUser(user);
        } catch (err) {
          console.error("Erro ao persistir usuário:", err);
          setUser(user); // Mantém o usuário logado mesmo se falhar o Firestore
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Error signing in:", error);
      if (error.code === 'auth/popup-blocked') {
        alert("Ops! Seu navegador bloqueou a janela de login. Por favor, clique no ícone de bloqueio na barra de endereços e permita pop-ups para este site.");
      } else if (error.code === 'auth/cancelled-popup-request') {
        // Ignora se o usuário fechar a janela
      } else {
        alert("Ocorreu um erro ao entrar com o Google. Se estiver em aba anônima, tente usar uma aba normal.");
      }
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export function LoginScreen() {
  const { signIn, loading } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="max-w-md w-full bg-white p-10 rounded-[32px] border border-gray-100 shadow-2xl">
        <h2 className="text-3xl mb-4 font-serif">Olá, Seja bem-vindo(a)</h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Para salvar seus cardápios e acessar suas consultas personalizadas, entre com sua conta do Google.
        </p>
        <Button 
          onClick={signIn} 
          disabled={loading}
          className="w-full h-16 rounded-2xl bg-brand hover:bg-brand-dark text-white font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-brand/20 transition-all hover:scale-[1.02]"
        >
          {loading ? <Loader2 className="animate-spin" /> : <LogIn className="w-6 h-6" />}
          Entrar com Google
        </Button>
        
        <p className="mt-6 text-sm text-gray-500 font-medium">
          Dica: Se estiver em <strong className="text-brand-dark">Aba Anônima</strong>, clique no ícone de "olho" ou "escudo" na barra de endereços e selecione <strong className="text-brand-dark">"Permitir Cookies"</strong> para conseguir logar.
        </p>

        <p className="mt-8 text-[12px] text-gray-400 uppercase font-bold tracking-widest">
          Ambiente 100% Seguro
        </p>
      </div>
    </div>
  );
}
