import portfolioData from '../data/portfolio.json';
import type { PortfolioData } from '../types/portfolio';

export function usePortfolioData(): PortfolioData {
  // In a real app, this could fetch from an API
  // For now, we load from the JSON file directly
  return portfolioData as PortfolioData;
}

export default usePortfolioData;
