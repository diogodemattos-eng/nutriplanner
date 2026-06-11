import { GoogleGenAI } from "@google/genai";
import { UserData } from "../types";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = typeof process !== 'undefined' ? process.env.GEMINI_API_KEY : (import.meta as any).env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Configuração da IA ausente: Chave de API não encontrada.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function generateMealPlan(userData: UserData) {
  const modelsToTry = ["gemini-3-flash-preview", "gemini-flash-latest", "gemini-3.1-flash-lite-preview"];
  let lastError: any = null;

  for (const modelId of modelsToTry) {
    try {
      console.log(`[NutriPlanner] Tentando gerar cardápio com modelo: ${modelId}`);
      const ai = getAI();
      
      const prompt = `
Você é o NutriPlanner, o nutricionista digital mais avançado do mundo.
Sua missão é criar um cardápio semanal (7 DIAS) extraordinário para:

PERFIL:
- NOME: ${userData.name}
- DADOS: ${userData.age} anos, ${userData.sex}, ${userData.weight}kg, ${userData.height}cm
- OBJETIVO: Perder ${userData.goalWeight}kg em ${userData.goalTime}
- JEJUM INTERMITENTE: ${userData.intermittentFasting ? `ATIVADO (Protocolo ${userData.fastingWindow})` : 'DESATIVADO'}
- RESTRIÇÕES: ${userData.restrictions}

REGRAS DE OURO DA ESTRUTURA:
1. HORÁRIOS PRECISOS: Para cada refeição, determine o horário ideal. Se o Jejum estiver Ativado, as refeições devem respeitar rigorosamente a janela de alimentação.
2. ALINHAMENTO VISUAL: Use cabeçalhos claros (## DIA X) e listas para as refeições.

FORMATO POR DIA:
## [DIA DA SEMANA]
### [HORÁRIO] - [NOME DA REFEIÇÃO]
- **O que comer:** [detalhes]
- **Quantidade:** [medidas caseiras]
- **Macro resumo:** [proteínas/carbs/gorduras]

AO FINAL DE TUDO:
1. LISTA DE COMPRAS completa para os 7 dias.
2. GUIA DE CHÁS (Especialmente para o período de jejum se ativado).
3. 3 DICAS DE OURO para não desistir.

Responda em Português do Brasil com tom motivador e profissional.
`;

      const response = await ai.models.generateContent({
        model: modelId,
        contents: [{ parts: [{ text: prompt }] }],
      });

      const text = response.text;
      
      if (!text) {
        throw new Error("A IA não retornou um conteúdo válido.");
      }
      
      return text;
    } catch (error: any) {
      lastError = error;
      const errorMsg = error.message || "";
      const isRetryable = errorMsg.includes("503") || errorMsg.includes("demand") || errorMsg.includes("indisponível");
      
      if (isRetryable) {
        console.warn(`[NutriPlanner] Modelo ${modelId} ocupado, tentando próximo...`);
        // Aguarda 1 segundo antes de tentar o próximo modelo
        await new Promise(resolve => setTimeout(resolve, 1000));
        continue;
      }
      
      // Se não for um erro de "alta demanda", joga o erro para cima imediatamente
      console.error(`[NutriPlanner] Erro não recuperável no modelo ${modelId}:`, error);
      break;
    }
  }

  // Se chegou aqui, todos os modelos falharam ou houve um erro crítico
  console.error("[NutriPlanner] Falha final após tentar múltiplos modelos:", lastError);
  
  if (lastError?.message?.includes("503") || lastError?.message?.includes("demand")) {
    throw new Error("Os sistemas de Inteligência Artificial estão com altíssima demanda agora. Por favor, tente novamente em 1 ou 2 minutos.");
  }
  
  if (lastError?.message?.includes("API_KEY_INVALID")) {
    throw new Error("Erro de configuração: Chave de API da IA não encontrada ou inválida.");
  }
  
  throw new Error(lastError?.message || "Erro desconhecido ao gerar seu cardápio personalizado.");
}
