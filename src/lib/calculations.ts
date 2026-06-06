import { 
  CLIENT_MULTIPLIERS, 
  COMPLEXITY_MULTIPLIERS, 
  DELIVERY_MULTIPLIERS, 
  MONTHLY_WORKING_HOURS, 
  OPERATIONAL_FEE_PERCENT, 
  PROFIT_MARGIN_PERCENT, 
  URGENCY_MULTIPLIERS,
  AVG_PROJECTS_PER_MONTH
} from '../constants';
import { 
  BudgetResult, 
  ClientType, 
  ComplexityLevel, 
  DeliveryType, 
  SelectedService, 
  Tool, 
  UrgencyLevel,
  IAMotionConfig,
  IAMotionTool
} from '../types';

export function calculateBudget(
  hourlyRate: number,
  selectedServices: SelectedService[],
  selectedTools: Tool[],
  clientType: ClientType,
  deliveryType: DeliveryType,
  complexity: ComplexityLevel,
  urgency: UrgencyLevel,
  iaMotionConfig: IAMotionConfig | null,
  activeIAMotionTool: IAMotionTool | null,
  iaTokenCostBRL: number
): BudgetResult {
  let totalHours = 0;
  let totalServiceBase = 0;

  selectedServices.forEach(service => {
    const hours = (service.customHours ?? service.estimatedHours) + ((service.customMinutes ?? service.estimatedMinutes) / 60);
    if (!service.isFixedPrice) {
      totalHours += hours;
    }
    totalServiceBase += service.customValue ?? service.baseValue;
  });
  
  // 1. Labor Cost (Only for non-fixed services)
  const baseLabor = hourlyRate * totalHours;
  
  // 2. Tool Cost (Diluted by average monthly project volume)
  const hasVariableServices = selectedServices.some(s => !s.isFixedPrice);
  const totalMonthlyTools = selectedTools.reduce((acc, tool) => acc + tool.monthlyCost, 0);
  const toolCost = (hasVariableServices || selectedServices.length > 0) ? (totalMonthlyTools / AVG_PROJECTS_PER_MONTH) : 0;
  
  // 3. IA Motion Costs
  let iaOperationalCost = 0;
  if (iaMotionConfig && activeIAMotionTool) {
    // Base tokens from tool
    const baseTokens = activeIAMotionTool.tokens;
    // Multiplier for duration and generations
    // Base is 15s. If 30s, multiplier is 2x.
    const durationMultiplier = iaMotionConfig.duration / 15;
    const totalTokensUsed = baseTokens * durationMultiplier * iaMotionConfig.generations;
    iaOperationalCost = totalTokensUsed * iaTokenCostBRL;
  }

  // 4. Operational and Profit
  const costBasis = baseLabor + totalServiceBase + iaOperationalCost;
  const operationalCost = costBasis * OPERATIONAL_FEE_PERCENT;
  const profitMargin = costBasis * PROFIT_MARGIN_PERCENT;
  
  const baseValue = costBasis + toolCost + operationalCost + profitMargin;
  
  // 5. Multipliers
  let multipliers = 
    CLIENT_MULTIPLIERS[clientType] * 
    DELIVERY_MULTIPLIERS[deliveryType] * 
    COMPLEXITY_MULTIPLIERS[complexity] * 
    URGENCY_MULTIPLIERS[urgency];

  // Hybrid workflow multiplier (IA + Manual Edition/Design)
  const categoriesUsed = new Set(selectedTools.map(t => t.category));
  const hasIA = categoriesUsed.has('IA') || activeIAMotionTool !== null;
  const hasManual = categoriesUsed.has('Design') || categoriesUsed.has('Vídeo');

  if (hasIA && hasManual) {
    multipliers *= 1.3; // 30% increase for value-added hybrid workflow
  }
  
  // IA Tool Multiplier (if active, use the tool's multiplier)
  if (activeIAMotionTool) {
    multipliers *= COMPLEXITY_MULTIPLIERS[activeIAMotionTool.multiplier];
  }

  const suggested = baseValue * multipliers;
  
  return {
    suggested,
    min: suggested * 0.85, // Slightly higher min for professional feel
    ideal: suggested,
    premium: suggested * 1.5,
    baseLabor,
    toolCost,
    operationalCost,
    profitMargin,
  };
}
