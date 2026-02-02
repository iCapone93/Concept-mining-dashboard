/**
 * SHAREHOLDER CONFIGURATION
 * 
 * Hier configureer je alle miners en hun shareholders.
 * Het systeem berekent automatisch de BTC/EUR verdeling op basis van percentages.
 * 
 * BELANGRIJK:
 * - Percentages per miner moeten optellen tot 100%
 * - Gebruik echte Bitcoin wallet adressen
 * - Het systeem ondersteunt onbeperkt aantal shareholders per miner
 */

export interface Shareholder {
  name: string                // Naam of identifier van shareholder
  walletAddress: string       // Bitcoin wallet address
  percentage: number          // Percentage van mining rewards (moet optellen tot 100% per miner)
  btcShare?: number          // Wordt automatisch berekend
  eurShare?: number          // Wordt automatisch berekend
}

export interface Miner {
  id: number
  name: string
  hashrate: string
  status: 'active' | 'offline' | 'maintenance'
  uptime: number
  dailyEarnings: number       // In BTC
  monthlyEarnings: number     // In BTC
  accumulatedBTC: number      // Totaal geaccumuleerd
  shareholders: Shareholder[]
}

export interface DashboardConfig {
  miners: Miner[]
  btcPrice: number
  nextPayoutDate: string
  totalHashrate: string
  payoutHistory: PayoutRecord[]
}

export interface PayoutRecord {
  date: string
  amount: number    // BTC
  eur: number
  txid: string
}

/**
 * PRODUCTION READY CONFIGURATIE
 * 
 * Pas deze data aan met echte informatie van f2pool API
 */
export const SHAREHOLDER_CONFIG: DashboardConfig = {
  btcPrice: 94850, // Update via API
  nextPayoutDate: '2025-03-01',
  totalHashrate: '255 TH/s',
  
  // MINERS CONFIGURATIE
  miners: [
    // ===== MINER 1: COMMUNITY MINER (10 shareholders) =====
    {
      id: 1,
      name: 'Community Miner Alpha',
      hashrate: '85 TH/s',
      status: 'active',
      uptime: 99.2,
      dailyEarnings: 0.00142,
      monthlyEarnings: 0.0412,
      accumulatedBTC: 0.0856,
      shareholders: [
        { name: 'Shareholder 1', walletAddress: 'bc1q...abc123', percentage: 15 },
        { name: 'Shareholder 2', walletAddress: 'bc1q...def456', percentage: 12 },
        { name: 'Shareholder 3', walletAddress: 'bc1q...ghi789', percentage: 10 },
        { name: 'Shareholder 4', walletAddress: 'bc1q...jkl012', percentage: 10 },
        { name: 'Shareholder 5', walletAddress: 'bc1q...mno345', percentage: 9 },
        { name: 'Shareholder 6', walletAddress: 'bc1q...pqr678', percentage: 8 },
        { name: 'Shareholder 7', walletAddress: 'bc1q...stu901', percentage: 8 },
        { name: 'Shareholder 8', walletAddress: 'bc1q...vwx234', percentage: 10 },
        { name: 'Shareholder 9', walletAddress: 'bc1q...yz5678', percentage: 10 },
        { name: 'Shareholder 10', walletAddress: 'bc1q...end999', percentage: 8 },
      ],
    },
    
    // ===== MINER 2: PARTNERSHIP (2 shareholders - 50/50) =====
    {
      id: 2,
      name: 'Partnership Miner Beta',
      hashrate: '92 TH/s',
      status: 'active',
      uptime: 98.8,
      dailyEarnings: 0.00154,
      monthlyEarnings: 0.0448,
      accumulatedBTC: 0.0923,
      shareholders: [
        { name: 'Partner A', walletAddress: 'bc1q...partner1', percentage: 50 },
        { name: 'Partner B', walletAddress: 'bc1q...partner2', percentage: 50 },
      ],
    },
    
    // ===== MINER 3: DEDICATED (1 shareholder - 100%) =====
    {
      id: 3,
      name: 'Dedicated Miner Gamma',
      hashrate: '78 TH/s',
      status: 'active',
      uptime: 99.5,
      dailyEarnings: 0.00131,
      monthlyEarnings: 0.0381,
      accumulatedBTC: 0.0794,
      shareholders: [
        { name: 'Solo Owner', walletAddress: 'bc1q...soloowner', percentage: 100 },
      ],
    },
    
    // ===== MINER 4: SMALL COMMUNITY (5 shareholders) =====
    {
      id: 4,
      name: 'Small Community Miner Delta',
      hashrate: '95 TH/s',
      status: 'active',
      uptime: 99.8,
      dailyEarnings: 0.00159,
      monthlyEarnings: 0.0463,
      accumulatedBTC: 0.0951,
      shareholders: [
        { name: 'Member 1', walletAddress: 'bc1q...member1', percentage: 25 },
        { name: 'Member 2', walletAddress: 'bc1q...member2', percentage: 25 },
        { name: 'Member 3', walletAddress: 'bc1q...member3', percentage: 20 },
        { name: 'Member 4', walletAddress: 'bc1q...member4', percentage: 20 },
        { name: 'Member 5', walletAddress: 'bc1q...member5', percentage: 10 },
      ],
    },
  ],
  
  // PAYOUT HISTORY
  payoutHistory: [
    { date: '2025-02-01', amount: 0.2341, eur: 22205.89, txid: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6' },
    { date: '2025-01-01', amount: 0.2198, eur: 20847.53, txid: 'e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0' },
    { date: '2024-12-01', amount: 0.2287, eur: 21691.45, txid: 'i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4' },
  ],
}

/**
 * UTILITY FUNCTIES
 */

// Valideer dat alle percentages per miner optellen tot 100%
export function validateShareholderPercentages(miner: Miner): boolean {
  const total = miner.shareholders.reduce((sum, sh) => sum + sh.percentage, 0)
  return Math.abs(total - 100) < 0.01 // Accepteer kleine floating point verschillen
}

// Bereken BTC en EUR shares voor alle shareholders van een miner
export function calculateShares(miner: Miner, btcPrice: number): Miner {
  const minersWithShares = { ...miner }
  minersWithShares.shareholders = miner.shareholders.map(sh => ({
    ...sh,
    btcShare: (miner.accumulatedBTC * sh.percentage) / 100,
    eurShare: (miner.accumulatedBTC * sh.percentage * btcPrice) / 100,
  }))
  return minersWithShares
}

// Bereken alle shares voor alle miners
export function calculateAllShares(config: DashboardConfig): DashboardConfig {
  return {
    ...config,
    miners: config.miners.map(miner => calculateShares(miner, config.btcPrice)),
  }
}

// Valideer complete configuratie
export function validateConfig(config: DashboardConfig): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  config.miners.forEach(miner => {
    // Check percentages
    if (!validateShareholderPercentages(miner)) {
      const total = miner.shareholders.reduce((sum, sh) => sum + sh.percentage, 0)
      errors.push(`${miner.name}: Percentages tellen op tot ${total}% (moet 100% zijn)`)
    }
    
    // Check shareholders count
    if (miner.shareholders.length === 0) {
      errors.push(`${miner.name}: Heeft geen shareholders`)
    }
    
    // Check wallet addresses
    miner.shareholders.forEach((sh, idx) => {
      if (!sh.walletAddress || sh.walletAddress.length < 20) {
        errors.push(`${miner.name} - ${sh.name}: Ongeldige wallet address`)
      }
    })
  })
  
  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * VOORBEELD GEBRUIK:
 * 
 * import { SHAREHOLDER_CONFIG, calculateAllShares, validateConfig } from '@/lib/config'
 * 
 * // Valideer configuratie
 * const validation = validateConfig(SHAREHOLDER_CONFIG)
 * if (!validation.valid) {
 *   console.error('Config errors:', validation.errors)
 * }
 * 
 * // Bereken shares
 * const configWithShares = calculateAllShares(SHAREHOLDER_CONFIG)
 * 
 * // Gebruik in components
 * const miners = configWithShares.miners
 */
