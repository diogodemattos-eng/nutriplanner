import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserData, Sex, ActivityLevel } from '../types';
import { ArrowRight, User, Target, Activity, AlertCircle, Utensils, Clock } from 'lucide-react';

interface ChatFlowProps {
  onComplete: (data: UserData) => void;
}

const QUESTIONS = [
  { id: 'name', label: 'Qual é o seu nome?', icon: <User className="w-6 h-6" />, placeholder: 'Ex: Diogo Mattos' },
  { id: 'age_sex', label: 'Idade e Sexo Biológico?', icon: <User className="w-6 h-6" />, placeholder: 'Ex: 35 anos, Masculino' },
  { id: 'weight_height', label: 'Peso (kg) e Altura (cm)?', icon: <Activity className="w-6 h-6" />, placeholder: 'Ex: 85kg, 180cm' },
  { id: 'goal', label: 'Objetivo de Perda de Peso?', icon: <Target className="w-6 h-6" />, placeholder: 'Ex: perder 10kg em 3 meses' },
  { id: 'activity', label: 'Nível de Atividade?', icon: <Activity className="w-6 h-6" />, description: 'Sedentário, Leve, Moderado ou Intenso' },
  { id: 'restrictions', label: 'Restrições ou Alergias?', icon: <AlertCircle className="w-6 h-6" />, placeholder: 'Ex: Sem lactose, vegetariano...' },
  { id: 'fasting', label: 'Deseja Jejum Intermitente?', icon: <Clock className="w-6 h-6" />, description: 'Responda "Sim" e o protocolo (ex: 16/8) ou "Não"' },
  { id: 'meals', label: 'Refeições por Dia?', icon: <Utensils className="w-6 h-6" />, placeholder: 'Ex: 4 refeições' },
  { id: 'cooking', label: 'Tempo Disponível?', icon: <Clock className="w-6 h-6" />, placeholder: 'Ex: Sim, 30 min por dia' },
];

export default function ChatFlow({ onComplete }: ChatFlowProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentInput, setCurrentInput] = useState('');

  const handleNext = () => {
    if (!currentInput.trim()) return;
    
    const newAnswers = { ...answers, [QUESTIONS[step].id]: currentInput };
    setAnswers(newAnswers);
    setCurrentInput('');

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const extractNum = (str: string, index: number = 0) => {
        const matches = str.match(/\d+/g);
        if (!matches) return 0;
        const val = parseFloat(matches[index] || matches[0]);
        return isNaN(val) ? 0 : val;
      };

      const data: UserData = {
        name: newAnswers.name,
        age: extractNum(newAnswers.age_sex, 0),
        sex: newAnswers.age_sex.toLowerCase().includes('fem') ? 'feminino' : 'masculino',
        weight: extractNum(newAnswers.weight_height, 0),
        height: extractNum(newAnswers.weight_height, 1) || extractNum(newAnswers.weight_height, 0),
        goalWeight: extractNum(newAnswers.goal, 0),
        goalTime: newAnswers.goal,
        activityLevel: parseActivity(newAnswers.activity),
        restrictions: newAnswers.restrictions,
        dislikes: '',
        mealsPerDay: extractNum(newAnswers.meals, 0) || 4,
        cookingAccess: newAnswers.cooking,
        intermittentFasting: newAnswers.fasting.toLowerCase().includes('sim'),
        fastingWindow: newAnswers.fasting.match(/\d+\/\d+/) ? newAnswers.fasting.match(/\d+\/\d+/)![0] : '',
      };
      onComplete(data);
    }
  };

  const parseActivity = (val: string): ActivityLevel => {
    const v = val.toLowerCase();
    if (v.includes('sed')) return 'sedentário';
    if (v.includes('lev')) return 'leve';
    if (v.includes('mod')) return 'moderado';
    if (v.includes('int')) return 'intenso';
    return 'sedentário';
  };

  return (
    <div className="max-w-xl mx-auto w-full px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.05, y: -20 }}
          className="premium-card"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 bg-brand-light text-brand rounded-xl flex items-center justify-center">
              {QUESTIONS[step].icon}
            </div>
            <div className="font-medium text-gray-400 text-sm">
              Passo {step + 1} de {QUESTIONS.length}
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl mb-10 font-serif">
            {QUESTIONS[step].label}
          </h2>

          <div className="relative">
            <input
              autoFocus
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNext()}
              placeholder={QUESTIONS[step].placeholder}
              className="premium-input w-full pr-16"
            />
            <button
              onClick={handleNext}
              disabled={!currentInput.trim()}
              className="absolute right-2 top-2 h-12 w-12 bg-brand text-white rounded-xl flex items-center justify-center transition-all hover:bg-brand-dark active:scale-95 disabled:opacity-30"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {QUESTIONS[step].description && (
            <p className="mt-4 text-gray-500 text-sm">
              {QUESTIONS[step].description}
            </p>
          )}

          <div className="flex gap-2 mt-12">
            {QUESTIONS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                  i <= step ? 'bg-brand' : 'bg-gray-100'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
