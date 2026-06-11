import React, { useState, useEffect } from 'react';
import { db, collection, orderBy, query, Timestamp, onSnapshot } from '../lib/firebase';
import { motion } from 'motion/react';
import { Users, FileText, Calendar, ChevronLeft, Search, User as UserIcon } from 'lucide-react';
import { Button } from './ui/button';

interface AdminStats {
  totalUsers: number;
  totalPlans: number;
}

interface UserSummary {
  id: string;
  name: string;
  email: string;
  createdAt: any;
  planCount: number;
}

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [stats, setStats] = useState<AdminStats>({ totalUsers: 0, totalPlans: 0 });
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setLoading(true);
    
    // Listen to users
    const qUsers = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribeUsers = onSnapshot(qUsers, (usersSnap) => {
      // Listen to plans to get counts
      const unsubscribePlans = onSnapshot(collection(db, 'mealPlans'), (plansSnap) => {
        const plansCountMap: Record<string, number> = {};
        plansSnap.docs.forEach(doc => {
          const data = doc.data();
          plansCountMap[data.uid] = (plansCountMap[data.uid] || 0) + 1;
        });

        const usersList: UserSummary[] = usersSnap.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || 'Sem Nome',
            email: data.email || 'Sem E-mail',
            createdAt: data.createdAt,
            planCount: plansCountMap[doc.id] || 0
          };
        });

        setUsers(usersList);
        setStats({
          totalUsers: usersList.length,
          totalPlans: plansSnap.size
        });
        setLoading(false);
      });

      return () => unsubscribePlans();
    });

    return () => unsubscribeUsers();
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '---';
    const date = timestamp instanceof Timestamp ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Button variant="ghost" onClick={onBack} className="mb-2 -ml-3 text-brand-dark hover:bg-brand-light">
              <ChevronLeft className="w-5 h-5 mr-1" /> Voltar ao App
            </Button>
            <h1 className="text-3xl font-serif text-brand-dark">Painel de Administração</h1>
            <p className="text-gray-500">Monitore o crescimento do seu app de nutrição.</p>
          </div>
          <div className="flex gap-4">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Buscar cliente..." 
                  className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 w-[240px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl">Recarregar</Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total de Clientes</p>
              <h2 className="text-4xl font-serif text-brand-dark">{stats.totalUsers}</h2>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Cardápios Gerados</p>
              <h2 className="text-4xl font-serif text-brand-dark">{stats.totalPlans}</h2>
            </div>
          </motion.div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Cardápios</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Data de Cadastro</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={4} className="px-6 py-6 h-12 bg-gray-50/20"></td>
                    </tr>
                  ))
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((client) => (
                    <tr key={client.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <UserIcon className="w-5 h-5 text-gray-400" />
                          </div>
                          <div>
                            <p className="font-bold text-brand-dark">{client.name}</p>
                            <p className="text-gray-400 text-xs">{client.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-3 py-1 bg-brand-light text-brand-dark rounded-full font-bold">
                          {client.planCount}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {formatDate(client.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-emerald-500 font-bold text-xs uppercase tracking-widest">Ativo</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">
                      Nenhum cliente encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
