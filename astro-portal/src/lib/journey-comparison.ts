/** Comparação de deslocamentos informados pelo usuário, sem tarifário ou dados pessoais. */
export type JourneyInput = { outMinutes: number; returnMinutes: number; days: number; dailyCost: number };

export function monthlyJourney(input: JourneyInput) {
  const { outMinutes, returnMinutes, days, dailyCost } = input;
  const minutesOk = [outMinutes, returnMinutes].every(n => Number.isInteger(n) && n >= 0 && n <= 720);
  if (!minutesOk || !Number.isInteger(days) || days < 1 || days > 31
      || !Number.isFinite(dailyCost) || dailyCost < 0 || dailyCost > 1000) return null;
  const dailyCents = Math.round(dailyCost * 100);
  if (Math.abs(dailyCost * 100 - dailyCents) > 1e-7) return null;
  return { minutes: (outMinutes + returnMinutes) * days, cents: dailyCents * days };
}
