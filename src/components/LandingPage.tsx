import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { CheckCircle2, ArrowRight, Zap, ShieldCheck, Star, Timer as TimerIcon, Flame, Coffee, Activity, AlertTriangle, Clock, Leaf, Moon, Printer } from 'lucide-react';

interface LandingPageProps {
  onStartApp: () => void;
}

// Horário fixo de início para a sessão do usuário (10 minutos de validade)
const TARGET_END_TIME = Date.now() + (10 * 60 * 1000);

export default function LandingPage({ onStartApp }: LandingPageProps) {
  const hotmartLink = "#"; 
  
  const [remainingSeconds, setRemainingSeconds] = useState(600);

  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((TARGET_END_TIME - now) / 1000));
      setRemainingSeconds(diff);
      
      if (diff > 0) {
        requestAnimationFrame(() => {
          setTimeout(updateTimer, 500); // Atualiza 2 vezes por segundo para maior precisão
        });
      }
    };

    const timerId = setTimeout(updateTimer, 0);
    return () => clearTimeout(timerId);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-red-500 selection:text-white">
      {/* Top Bar - Urgency */}
      <div className="bg-black text-white py-3 text-center text-xs font-black uppercase tracking-[0.2em] sticky top-0 z-[100] border-b border-white/10 uppercase">
        ⚠️ Plano Promocional expira hoje, corra e não deixe essa oportunidade de transformar sua saúde em apenas um click
      </div>

      {/* Hero Section - Aggressive Call */}
      <section className="relative pt-8 pb-32 px-6 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop" 
            alt="Fundo Cozinha" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/40 to-white" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center mb-16 relative z-10">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-8 flex flex-col items-center"
          >
            <div className="w-32 h-32 rounded-full shadow-2xl overflow-hidden bg-white flex items-center justify-center p-0 border-4 border-emerald-500">
              <img 
                src="https://iili.io/BUQqkVj.png" 
                alt="NutriPlanner Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-left"
          >
            <div className="mb-8">
              <div className="bg-red-600 text-white py-3 px-6 rounded-full inline-flex items-center gap-3 font-black text-xl shadow-xl border-2 border-white/20">
                <Clock className="w-6 h-6" />
                <span className="uppercase tracking-tighter">
                  Oferta expira em: {formatTime(remainingSeconds)}
                </span>
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter uppercase mb-8">
              <span className="text-emerald-600 italic">PROTOCOLO</span> <br />
              EMAGRECER <br />
              <span className="text-red-600">30 DIAS</span>
            </h1>
            
            <p className="text-2xl font-black text-emerald-600 mb-6 uppercase italic tracking-tight">PARE DE TENTAR, COMECE A EMAGRECER HOJE!</p>
            
            <div className="max-w-xl text-lg font-bold mb-8 text-slate-600 leading-tight">
              O <span className="text-slate-900 font-black">NutriPlanner</span> entrega seu Protocolo de 7 Dias completo. É a única tecnologia do mundo que cria cardápios inteligentes com:
              <ul className="mt-4 space-y-2 text-slate-800">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Café, Almoço e Jantar Detalhados</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Café da Tarde e Lanche da Noite</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Protocolo de Jejum Intermitente + Chás</li>
              </ul>
            </div>

            <div className="bg-emerald-50 border-l-8 border-emerald-500 p-6 mb-10 max-w-xl rounded-r-2xl shadow-sm">
              <p className="text-sm font-black text-emerald-800 uppercase flex items-center gap-2 mb-1">
                <Printer className="w-5 h-5" /> Liberdade Total:
              </p>
              <p className="text-sm text-emerald-700 font-bold leading-relaxed">
                Você decide hoje como levar seu plano: salve em <span className="bg-emerald-200 px-1 rounded">PDF</span> no celular ou <span className="bg-emerald-200 px-1 rounded">Imprima</span> para colar na geladeira!
              </p>
            </div>
            
            <div className="flex flex-col gap-4 items-start">
              <Button 
                size="lg"
                onClick={() => window.open(hotmartLink, '_blank')}
                className="h-24 w-full md:w-auto px-16 text-2xl font-black rounded-3xl bg-red-600 hover:bg-black text-white shadow-[0_20px_60px_rgba(220,38,38,0.4)] transition-all hover:scale-105 active:scale-95 uppercase tracking-tighter border-b-8 border-red-800 active:border-b-0"
              >
                QUERO MEU PROTOCOLO AGORA!
              </Button>
              <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest pl-2">
                <ShieldCheck className="w-4 h-4" /> Pagamento 100% Seguro via Hotmart
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            className="relative flex justify-center items-center lg:justify-end"
          >
            <div className="absolute inset-x-0 inset-y-0 bg-emerald-500/30 blur-[150px] rounded-full" />
            
            {/* Main Mockup Composition using the provided real image */}
            <div className="relative z-10 w-full flex justify-center lg:justify-end">
              <img 
                src="https://iili.io/BU2KPxn.png" 
                alt="NutriPlanner Mockup Real" 
                className="w-full max-w-[800px] drop-shadow-[0_40px_80px_rgba(0,0,0,0.5)] rounded-[20px]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* NutriPlanner Tech - High Visibility */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="text-center mb-20 max-w-3xl">
            <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Exclusivo NutriPlanner IA</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-tighter mb-8">
              A ÚNICA TECNOLOGIA QUE CRIA <span className="text-emerald-400">PLANOS COM CHÁS E JEJUM</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors">
              <Coffee className="w-12 h-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">Protocolo de Chás</h3>
              <p className="opacity-70 font-medium">Na hora de criar seu cardápio, a IA insere estrategicamente os Chás para acelerar seu metabolismo e desinchar.</p>
            </div>
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors">
              <Zap className="w-12 h-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">Jejum Intermitente</h3>
              <p className="opacity-70 font-medium">Ajuste opcional no NutriPlanner para organizar suas janelas de alimentação de forma científica e automática.</p>
            </div>
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors">
              <Star className="w-12 h-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">6 Refeições Diárias</h3>
              <p className="opacity-70 font-medium">Cardápio completo para Café, Almoço, Lanche, Jantar e Ceia. Nutrição estratégica para você emagrecer sem passar fome.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Bonus Section - 6 Ebooks */}
      <section className="py-24 px-6 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black leading-[0.8] tracking-tighter uppercase mb-6">
            E TEM MAIS... <br /> OS <span className="text-slate-900">BÔNUS SÃO SEUS!</span>
          </h2>
          <p className="text-xl font-bold uppercase tracking-widest opacity-90">Ao entrar hoje, você leva 6 ferramentas extras de graça:</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { t: "7 Chás que Aceleram o Metabolismo", img: "https://iili.io/BUQbH8v.png" },
            { t: "Protocolo Natural de Emagrecimento 30 dias", img: "https://iili.io/BUQDyFa.png" },
            { t: "7 chás queimar gordura", img: "https://iili.io/BUQDm6g.png" },
            { t: "Queime Gordura Sem Academia", img: "https://iili.io/BUQbd9R.png" },
            { t: "Guia Completo de Suplementos para emagrecer", img: "https://iili.io/BUQb3wN.png" },
            { t: "7 Chás Poderosos (Noite)", img: "https://iili.io/BUQb9cJ.png" }
          ].map((book, i) => (
            <motion.div 
              whileHover={{ scale: 1.05 }}
              key={i} 
              className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-center flex flex-col items-center group cursor-pointer"
            >
              <div className="w-full aspect-[3/4] rounded-2xl bg-white overflow-hidden mb-6 group-hover:rotate-2 transition-transform shadow-xl">
                <img 
                  src={book.img} 
                  alt={book.t} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-sm font-black uppercase leading-tight h-10 flex items-center justify-center">{book.t}</h3>
              <div className="mt-4 text-[10px] font-black bg-white text-emerald-600 px-3 py-1 rounded-full uppercase">Grátis hoje</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Results Section - Real People */}
      <section className="py-24 px-6 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-emerald-600 font-black uppercase tracking-widest text-sm mb-4 block">Resultados Reais de Pessoas Comuns</span>
          <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-6">
            VEJA O QUE QUEM <br /> <span className="text-red-600">JÁ COMEÇOU A DIZER:</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mb-20 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full translate-y-10" />
            <img 
              src="https://iili.io/BU2nc3G.png" 
              alt="Resultados Reais NutriPlanner" 
              className="relative z-10 w-full rounded-[40px] shadow-2xl border-4 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-3xl font-black uppercase tracking-tighter text-xl shadow-xl rotate-3">
              RESULTADOS COMPROVADOS!
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              url: "https://iili.io/BUQnQWu.png",
              name: "Carla Mendes",
              result: "-8kg em 30 dias",
              comment: "O NutriPlanner mudou minha rotina! Nunca foi tão fácil seguir um cardápio."
            },
            {
              url: "https://iili.io/BUQnLxe.png",
              name: "Ricardo Alves",
              result: "-12kg em 45 dias",
              comment: "A praticidade dos chás e do jejum integrados fez toda a diferença pra mim."
            },
            {
              url: "https://iili.io/BUQnDfj.png",
              name: "Beatriz Santos",
              result: "-6kg em 20 dias",
              comment: "Finalmente encontrei algo que funciona e que eu consigo manter no dia a dia."
            },
            {
              url: "https://iili.io/BUQnZib.png",
              name: "Fernanda Costa",
              result: "-15kg em 60 dias",
              comment: "Os bônus são incríveis e o suporte da IA tira todas as minhas dúvidas na hora!"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative group h-full"
            >
              <div className="absolute inset-0 bg-emerald-500 rounded-[32px] translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
              <div className="relative bg-white p-4 rounded-[32px] border-2 border-slate-900 shadow-xl overflow-hidden h-full flex flex-col">
                <img 
                  src={item.url} 
                  alt={`Resultado ${item.name}`} 
                  className="w-full h-auto rounded-[20px] mb-6 border border-slate-100"
                  referrerPolicy="no-referrer"
                />
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-emerald-500 text-emerald-500" />)}
                </div>
                <h4 className="text-lg font-black uppercase tracking-tighter text-slate-900">{item.name}</h4>
                <p className="text-xs font-black text-emerald-600 uppercase mb-4">{item.result}</p>
                <p className="text-sm font-bold text-slate-600 leading-tight italic">"{item.comment}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof - Large Counter */}
      <section className="py-32 px-6 bg-slate-900 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="mb-12"
          >
            <div className="text-emerald-400 text-8xl md:text-[10rem] font-black tracking-tighter leading-none">+2.450</div>
            <div className="text-white text-3xl md:text-5xl font-black uppercase tracking-tight -mt-4">
              PESSOAS JÁ <span className="text-emerald-400">TRANSFORMARAM SUAS VIDAS.</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-16 text-emerald-400 font-bold text-2xl md:text-3xl italic uppercase tracking-tight"
          >
            "O seu corpo é o reflexo das suas escolhas. <br className="hidden md:block"/> 
            Faça hoje a escolha que o seu 'eu' do futuro irá agradecer!"
          </motion.div>

          <Button 
            size="lg"
            onClick={() => window.open(hotmartLink, '_blank')}
            className="h-24 px-12 text-2xl font-black rounded-full bg-red-600 hover:bg-emerald-500 text-white shadow-2xl transition-all hover:scale-105 uppercase tracking-tighter"
          >
            EU QUERO SER O PRÓXIMO RESULTADO!
          </Button>
        </div>
        
        {/* Abstract background circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-white/5 rounded-full pointer-events-none" />
      </section>

      {/* Value Proposition - Aggressive Table */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto border-4 border-slate-900 rounded-[40px] overflow-hidden shadow-2xl">
          <div className="bg-slate-900 text-white p-10 text-center">
            <h3 className="text-3xl font-black uppercase mb-2">Resumo da sua Transformação</h3>
            <p className="opacity-70 font-bold uppercase text-xs tracking-widest">Tudo o que você vai desbloquear hoje:</p>
          </div>
          <div className="p-8 md:p-12 space-y-6">
            {[
              { it: "Protocolo Emagrecer 30 Dias", p: "R$ 97,00" },
              { it: "Combo com 6 e-books bônus", p: "R$ 59,00" },
              { it: "Acesso Vitalício ao App NutriPlanner", p: "R$ 199,00" },
              { it: "Personalizado via IA", p: "Inestimável" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center border-b-2 border-slate-100 pb-4">
                <span className="font-black uppercase tracking-tight text-slate-700">{item.it}</span>
                <span className="font-bold text-slate-400 line-through">{item.p}</span>
              </div>
            ))}
            
            <div className="pt-6 text-center">
              <div className="text-sm text-slate-500 font-bold uppercase mb-2">De R$ 355,00 por apenas:</div>
              <div className="text-7xl font-black text-emerald-600 tracking-tighter mb-2">2x R$ 4,99</div>
              <div className="text-xl font-black text-slate-900 uppercase">ou R$ 9,99 à vista</div>
            </div>

            <Button 
              size="lg"
              onClick={() => window.open(hotmartLink, '_blank')}
              className="w-full h-24 text-2xl font-black rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl transition-all hover:scale-105 uppercase tracking-tighter mt-10"
            >
              SIM! QUERO MUDAR MEU CORPO AGORA!
            </Button>
            
            <div className="flex items-center justify-center gap-4 mt-8">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">7 Dias de Garantia Incondicional</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-50 border-t border-slate-200 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-4">
            <img 
              src="https://iili.io/BUQqkVj.png" 
              alt="NutriPlanner Logo" 
              className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
              referrerPolicy="no-referrer"
            />
            <div className="text-3xl font-black tracking-[-1.5px] text-emerald-600 uppercase italic">Método Emagrecer.</div>
          </div>
          <p className="text-[10px] font-black opacity-30 uppercase tracking-widest text-center">
            Este produto não substitui o parecer médico profissional. Sempre consulte seu médico antes de iniciar qualquer dieta. <br />
            © 2026 MÉTODO EMAGRECER. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
