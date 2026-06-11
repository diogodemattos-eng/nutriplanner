import React, { useEffect, useState } from 'react';
import { db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from './AuthWrapper';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ChevronLeft, Calendar, FileText, Trash2, Loader2 } from 'lucide-react';
import { deleteDoc, doc } from 'firebase/firestore';

interface MealPlan {
  id: string;
  content: string;
  createdAt: any;
  userData: any;
}

interface MealHistoryProps {
  onBack: () => void;
  onSelectPlan: (content: string) => void;
}

export default function MealHistory({ onBack, onSelectPlan }: MealHistoryProps) {
  const { user } = useAuth();
  const [plans, setPlans] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'mealPlans'),
      where('uid', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const plansData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MealPlan[];
      setPlans(plansData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'mealPlans');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Tem certeza que deseja excluir este cardápio?')) {
      try {
        await deleteDoc(doc(db, 'mealPlans', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `mealPlans/${id}`);
      }
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-6 py-10 space-y-10 min-h-screen">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="rounded-full w-12 h-12 p-0">
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Meus Cardápios</h1>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-brand animate-spin mb-4" />
          <p className="font-black text-ink uppercase tracking-widest text-xs">Carregando histórico...</p>
        </div>
      ) : plans.length === 0 ? (
        <div className="card-bold text-center py-20">
          <FileText className="w-16 h-16 text-brand/20 mx-auto mb-6" />
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-2 text-ink">Nenhum plano salvo</h2>
          <p className="text-ink font-black mb-8">Você ainda não gerou nenhum cardápio personalizado.</p>
          <Button onClick={onBack} className="bg-brand hover:bg-brand/90 text-white font-black uppercase tracking-tighter px-8 h-14 rounded-2xl">
            Gerar meu primeiro plano
          </Button>
        </div>
      ) : (
        <div className="grid gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelectPlan(plan.content)}
              className="card-bold hover:border-brand transition-all cursor-pointer group relative"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 border-2 border-ink">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-brand uppercase tracking-widest mb-1 bg-brand/5 px-2 py-0.5 rounded-md inline-block">
                      {formatDate(plan.createdAt)}
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-ink mb-1">
                      Plano para {plan.userData?.goalWeight}kg em {plan.userData?.goalTime}
                    </h3>
                    <p className="text-sm text-ink font-black">
                      Objetivo: {plan.userData?.goalWeight}kg • {plan.userData?.mealsPerDay} refeições/dia
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={(e) => handleDelete(e, plan.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-xl"
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
