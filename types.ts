export interface LotteryGame {
  id: string;
  name: string;
  description: string;
  totalNumbers: number;
  numbersToChoose: number;
  maxNumbersToChoose?: number;
  color: string;
  accentColor: string;
  prices: { [key: number]: number };
}

export interface LotteryResult {
  contest: number;
  date: string;
  numbers: number[];
}
