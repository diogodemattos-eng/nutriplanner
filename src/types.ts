export type Sex = 'masculino' | 'feminino';
export type ActivityLevel = 'sedentário' | 'leve' | 'moderado' | 'intenso';

export interface UserData {
  name: string;
  age: number;
  sex: Sex;
  weight: number;
  height: number;
  goalWeight: number;
  goalTime: string;
  activityLevel: ActivityLevel;
  restrictions: string;
  dislikes: string;
  mealsPerDay: number;
  cookingAccess: string;
  intermittentFasting: boolean;
  fastingWindow?: string;
}

export interface CalculationResult {
  tmb: number;
  get: number;
  dailyCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
}
