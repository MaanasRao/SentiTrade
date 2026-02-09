/**
 * Mapping of industries/sectors to recommended stocks
 * Prioritizing Canadian stocks where applicable
 */

export const INDUSTRY_STOCKS: Record<string, string[]> = {
  // Technology sector - includes Canadian and major tech
  technology: [
    "AAPL",   // Apple
    "GOOGL",  // Google
    "NVDA",   // NVIDIA
    "IBM",    // IBM
  ],

  // Financial Services - Canadian banks prioritized
  finance: [
    "BMO",    // Bank of Montreal (Canadian)
    "TD",     // Toronto-Dominion (Canadian)
    "BNS",    // Bank of Nova Scotia (Canadian)
  ],

  // Energy sector - Canadian oil & gas prioritized
  energy: [
    "CNQ",    // Canadian Natural Resources (Canadian)
  ],

  // Healthcare sector
  healthcare: [
    "JNJ",    // Johnson & Johnson
    "PFE",    // Pfizer
  ],

  // Consumer Goods sector
  consumer: [
    "L",      // Loblaw (Canadian)
    "DOL",    // Dollarama (Canadian)
  ],

  // Industrial sector
  industrial: [
    "CNI",    // CN Rail (Canadian)
    "CP",     // Canadian Pacific (Canadian)
  ],

  // Telecommunications sector
  telecommunications: [
    "BCE",    // Bell Canada (Canadian)
    "T",      // Telus (Canadian) / AT&T
  ],

  // Utilities sector
  utilities: [
    "FTS",    // Fortis (Canadian)
    "H",      // Hydro One (Canadian)
  ],

  // Real Estate sector
  "real-estate": [
    "BAM",    // Brookfield Asset Management (Canadian)
  ],

  // Materials sector
  materials: [
    "NTR",    // Nutrien (Canadian)
  ],
};

/**
 * Get all unique stocks for the given sectors
 * @param sectors - Array of sector values (e.g., ["technology", "finance"])
 * @returns Array of unique stock tickers
 */
export function getStocksForSectors(sectors: string[]): string[] {
  const stocksSet = new Set<string>();

  for (const sector of sectors) {
    const sectorStocks = INDUSTRY_STOCKS[sector] || [];
    for (const stock of sectorStocks) {
      stocksSet.add(stock);
    }
  }

  return Array.from(stocksSet);
}

/**
 * Merge recommended stocks with existing tickers (no duplicates)
 * @param existingTickers - Current user tickers
 * @param newTickers - Tickers to add from industry selection
 * @returns Merged array with no duplicates
 */
export function mergeStocksWithExisting(
  existingTickers: string[],
  newTickers: string[]
): string[] {
  const tickersSet = new Set(existingTickers.map((t) => t.toUpperCase()));

  for (const ticker of newTickers) {
    tickersSet.add(ticker.toUpperCase());
  }

  return Array.from(tickersSet);
}
