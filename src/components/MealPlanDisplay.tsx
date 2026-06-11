import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Printer, ChevronLeft, Droplets, Moon, UtensilsCrossed, Zap, Leaf as LeafIcon, Dumbbell, AlertCircle, Download } from 'lucide-react';

const NUTRITION_TIPS = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Hidratação Estratégica",
    desc: "Beba 500ml de água logo ao acordar para despertar seu metabolismo."
  },
  {
    icon: <Moon className="w-6 h-6" />,
    title: "Sono Reparador",
    desc: "Dormir 7-8h regula os hormônios da fome (leptina e grelina)."
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6" />,
    title: "Mastigação Lenta",
    desc: "O cérebro leva 20 min para sinalizar saciedade. Mastigue bem!"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Proteína em Tudo",
    desc: "Inclua proteína em todas as refeições para manter a massa magra."
  },
  {
    icon: <LeafIcon className="w-6 h-6" />,
    title: "Regra dos 80/20",
    desc: "80% comida de verdade, 20% flexibilidade para não desistir."
  },
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "Movimento Diário",
    desc: "Mesmo 15 min de caminhada fazem diferença no déficit calórico."
  }
];

interface MealPlanDisplayProps {
  plan: string;
  onReset: () => void;
}

export default function MealPlanDisplay({ plan, onReset }: MealPlanDisplayProps) {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8 md:py-16 space-y-12">
      <header className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl mb-2">Seu Plano Nutricional</h1>
          <p className="text-gray-500 font-medium italic">Foco, constância e resultados extraordinários.</p>
        </div>
        <div className="flex flex-wrap gap-3 no-print">
          <Button variant="outline" onClick={onReset} className="rounded-xl border-gray-200">
            <ChevronLeft className="w-5 h-5 mr-2" /> Novo Plano
          </Button>
          <Button onClick={() => window.print()} className="rounded-xl bg-brand hover:bg-brand-dark">
            <Printer className="w-5 h-5 mr-2" /> Imprimir PDF
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
        <main className="premium-card !p-0 overflow-hidden border-0">
          <div className="p-8 md:p-12 lg:p-16">
            <div className="markdown-body prose prose-emerald max-w-none prose-p:text-ink prose-headings:text-brand-dark prose-p:leading-relaxed">
              {plan ? (
                <ReactMarkdown>{plan}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <AlertCircle className="w-16 h-16 text-red-300 mb-6" />
                  <h2 className="text-3xl mb-2 text-ink">Plano não encontrado</h2>
                  <p className="text-gray-500">Tente gerar um novo cardápio.</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <aside className="space-y-6 no-print">
          <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl shadow-brand-dark/20 relative overflow-hidden">
             <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-brand/10 rounded-full blur-3xl"></div>
            <h2 className="text-2xl mb-6 text-white font-serif">Dicas do Nutri</h2>
            <div className="space-y-6">
              {NUTRITION_TIPS.slice(0, 4).map((tip, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="bg-brand/20 text-brand p-2 rounded-lg group-hover:bg-brand group-hover:text-white transition-colors">{tip.icon}</div>
                  <div>
                    <h3 className="text-white font-sans font-bold text-sm uppercase tracking-wider">{tip.title}</h3>
                    <p className="text-emerald-50/80 text-sm mt-1 leading-snug">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card bg-white border border-brand/10">
            <h2 className="text-2xl mb-4 font-serif text-brand-dark">Meta de Hidratação</h2>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              A água é o combustível essencial para todos os seus processos metabólicos.
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-serif text-brand-dark">35ml</span>
              <span className="text-gray-500 font-medium italic text-sm">por kg de peso</span>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .markdown-body h2 {
          @apply font-serif text-4xl text-brand-dark mt-16 mb-8 border-l-8 border-brand pl-6 uppercase tracking-tight;
        }
        .markdown-body h3 {
          @apply font-sans font-bold text-xl text-brand-dark mt-10 mb-4 bg-brand-light px-4 py-2 rounded-xl inline-block border border-brand/20;
        }
        .markdown-body p {
          @apply text-lg text-ink leading-relaxed mb-6 font-medium;
        }
        .markdown-body ul {
          @apply grid grid-cols-1 gap-4 mb-10 list-none p-0;
        }
        .markdown-body li {
          @apply bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex flex-col hover:border-brand transition-colors;
        }
        .markdown-body li strong {
          @apply text-brand-dark font-black uppercase text-xs tracking-widest mb-1 block;
        }
        .markdown-body hr {
          @apply my-12 border-t border-gray-100;
        }
        @media (min-width: 768px) {
           .markdown-body ul {
              @apply grid-cols-2;
           }
        }
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; font-size: 11pt !important; }
          .premium-card { border: none !important; box-shadow: none !important; }
          .markdown-body h2 { font-size: 24pt !important; margin-top: 2rem !important; }
          .markdown-body img { display: none; }
          .markdown-body li { break-inside: avoid; border: 1px solid #eee !important; }
        }
      `}</style>
    </div>
  );
}
