'use client'

import { useState, useEffect } from 'react'
import { SHAREHOLDER_CONFIG, calculateAllShares, validateConfig, type Miner as MinerType } from '@/lib/config'

type Miner = MinerType
type Shareholder = { name: string; btc: number; eur: number }

export default function Home() {
  const [view, setView] = useState('overview')
  const [selectedMiner, setSelectedMiner] = useState<Miner | null>(null)
  const [DATA, setDATA] = useState(() => calculateAllShares(SHAREHOLDER_CONFIG))
  const [configErrors, setConfigErrors] = useState<string[]>([])

  // Validate configuration on mount
  useEffect(() => {
    const validation = validateConfig(SHAREHOLDER_CONFIG)
    if (!validation.valid) {
      setConfigErrors(validation.errors)
      console.error('Configuration errors:', validation.errors)
    }
  }, [])

  const totalBTC = DATA.miners.reduce((sum, m) => sum + m.accumulatedBTC, 0)
  const totalEUR = totalBTC * DATA.btcPrice
  const dailyBTC = DATA.miners.reduce((sum, m) => sum + m.dailyEarnings, 0)
  const dailyEUR = dailyBTC * DATA.btcPrice

  const getShareholderTotals = (): Shareholder[] => {
    const totals: { [key: string]: Shareholder } = {}
    DATA.miners.forEach((m) => {
      m.shareholders.forEach((sh) => {
        if (!totals[sh.name]) totals[sh.name] = { name: sh.name, btc: 0, eur: 0 }
        totals[sh.name].btc += sh.btcShare || 0
        totals[sh.name].eur += sh.eurShare || 0
      })
    })
    return Object.values(totals)
  }

  return (
    <div>
      <div className="header">
        <div className="container">
          <div className="header-inner">
            <div className="header-left">
              <div className="header-icon">⛏️</div>
              <div>
                <div className="header-title">Bitkoning Mining Dashboard</div>
                <div className="header-subtitle">f2pool - Bitcoin Mining</div>
              </div>
            </div>
            <div>
              <div className="header-price-label">BTC Prijs</div>
              <div className="header-price">€{DATA.btcPrice.toLocaleString('nl-NL')}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="nav">
        <div className="container">
          <div className="nav-inner">
            <button
              className={`nav-button ${view === 'overview' && !selectedMiner ? 'active' : ''}`}
              onClick={() => {
                setView('overview')
                setSelectedMiner(null)
              }}
            >
              📊 Overzicht
            </button>
            <button
              className={`nav-button ${view === 'shareholders' ? 'active' : ''}`}
              onClick={() => {
                setView('shareholders')
                setSelectedMiner(null)
              }}
            >
              👥 Shareholders
            </button>
          </div>
        </div>
      </div>

      <div className="main">
        <div className="container">
          {configErrors.length > 0 && (
            <div className="alert" style={{ background: '#fee2e2', borderLeftColor: '#dc2626' }}>
              <div className="alert-inner">
                <div className="alert-icon">❌</div>
                <div>
                  <div className="alert-title" style={{ color: '#991b1b' }}>Configuratie Fouten</div>
                  {configErrors.map((error, i) => (
                    <div key={i} className="alert-text" style={{ color: '#dc2626' }}>{error}</div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {selectedMiner ? (
            <MinerDetail miner={selectedMiner} onBack={() => setSelectedMiner(null)} />
          ) : view === 'overview' ? (
            <Overview
              totalBTC={totalBTC}
              totalEUR={totalEUR}
              dailyBTC={dailyBTC}
              dailyEUR={dailyEUR}
              onMinerClick={setSelectedMiner}
              DATA={DATA}
            />
          ) : (
            <Shareholders shareholders={getShareholderTotals()} DATA={DATA} />
          )}
        </div>
      </div>

      <div className="footer">
        <div className="container">
          <div className="footer-inner">
            <div>© 2025 Bitkoning.nl - Mining Dashboard</div>
            <div className="footer-right">
              <span>🟢 Systeem Online</span>
              <span>|</span>
              <span>Laatste update: {new Date().toLocaleString('nl-NL')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Overview({
  totalBTC,
  totalEUR,
  dailyBTC,
  dailyEUR,
  onMinerClick,
  DATA,
}: {
  totalBTC: number
  totalEUR: number
  dailyBTC: number
  dailyEUR: number
  onMinerClick: (miner: Miner) => void
  DATA: typeof SHAREHOLDER_CONFIG
}) {
  return (
    <>
      <div className="grid-4">
        <div className="stat-card gradient-orange card-hover">
          <div className="stat-header">
            <div className="stat-title">Totaal Hashrate</div>
            <div className="stat-icon">⚡</div>
          </div>
          <div className="stat-value">{DATA.totalHashrate}</div>
          <div className="stat-subtitle">Combined mining power</div>
        </div>
        <div className="stat-card gradient-blue card-hover">
          <div className="stat-header">
            <div className="stat-title">Geaccumuleerd</div>
            <div className="stat-icon">💰</div>
          </div>
          <div className="stat-value">{totalBTC.toFixed(4)} BTC</div>
          <div className="stat-subtitle">
            €{totalEUR.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
          </div>
          <div className="stat-trend">📈 12.4% vs vorige maand</div>
        </div>
        <div className="stat-card gradient-green card-hover">
          <div className="stat-header">
            <div className="stat-title">Dagelijkse Earnings</div>
            <div className="stat-icon">📈</div>
          </div>
          <div className="stat-value">{dailyBTC.toFixed(6)} BTC</div>
          <div className="stat-subtitle">
            €{dailyEUR.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
          </div>
          <div className="stat-trend">📈 5.2% vs vorige maand</div>
        </div>
        <div className="stat-card gradient-orange card-hover">
          <div className="stat-header">
            <div className="stat-title">Volgende Payout</div>
            <div className="stat-icon">📅</div>
          </div>
          <div className="stat-value">{DATA.nextPayoutDate}</div>
          <div className="stat-subtitle">Maandelijkse distributie</div>
        </div>
      </div>

      <div className="alert">
        <div className="alert-inner">
          <div className="alert-icon">⚠️</div>
          <div>
            <div className="alert-title">Emergency Payout Trigger</div>
            <div className="alert-text">
              Automatische payout bij €10.000+ per miner. Huidige hoogste: €
              {(DATA.miners[1].accumulatedBTC * DATA.btcPrice).toLocaleString('nl-NL', {
                minimumFractionDigits: 2,
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="section-title">Actieve Miners ({DATA.miners.length})</div>
      <div className="grid-3" style={{ gridTemplateColumns: DATA.miners.length === 4 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)' }}>
        {DATA.miners.map((m) => (
          <MinerCard key={m.id} miner={m} onClick={onMinerClick} btcPrice={DATA.btcPrice} />
        ))}
      </div>
    </>
  )
}

function MinerCard({ miner, onClick, btcPrice }: { miner: Miner; onClick: (miner: Miner) => void; btcPrice: number }) {
  const eur = miner.accumulatedBTC * btcPrice
  const shareholderCount = miner.shareholders.length
  return (
    <div className="card card-hover" onClick={() => onClick(miner)} style={{ cursor: 'pointer' }}>
      <div className="miner-header">
        <div className="miner-title">{miner.name}</div>
        <span className="status-badge status-active">🟢 Actief</span>
      </div>
      
      <div style={{ marginBottom: '0.75rem', fontSize: '0.875rem', color: '#6b7280' }}>
        👥 {shareholderCount} Shareholder{shareholderCount !== 1 ? 's' : ''}
      </div>
      
      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-label">Hashrate</div>
          <div className="stat-value-lg">{miner.hashrate}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Uptime</div>
          <div className="stat-value-green">{miner.uptime}%</div>
        </div>
      </div>
      <div className="divider">
        <div className="reward-label">Geaccumuleerde Rewards</div>
        <div className="reward-btc">{miner.accumulatedBTC.toFixed(6)} BTC</div>
        <div className="reward-eur">€{eur.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}</div>
      </div>
      <div className="earnings-grid">
        <div className="earning-box blue">
          <div className="earning-label">Dagelijks</div>
          <div className="earning-value-blue">{miner.dailyEarnings.toFixed(6)} BTC</div>
        </div>
        <div className="earning-box green">
          <div className="earning-label">Maandelijks</div>
          <div className="earning-value-green">{miner.monthlyEarnings.toFixed(6)} BTC</div>
        </div>
      </div>
    </div>
  )
}

function MinerDetail({ miner, onBack }: { miner: Miner; onBack: () => void }) {
  const eur = miner.accumulatedBTC * SHAREHOLDER_CONFIG.btcPrice
  const shareholderCount = miner.shareholders.length
  
  return (
    <>
      <button className="back-btn" onClick={onBack}>
        ← Terug naar overzicht
      </button>
      <div className="card">
        <div className="miner-header">
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1f2937' }}>{miner.name}</div>
          <span className="status-badge status-active">🟢 Actief</span>
        </div>
        
        <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
          👥 {shareholderCount} Shareholder{shareholderCount !== 1 ? 's' : ''} · 
          Type: {shareholderCount === 1 ? ' Dedicated' : shareholderCount === 2 ? ' Partnership' : shareholderCount <= 5 ? ' Small Community' : ' Large Community'}
        </div>

        <div className="detail-stats">
          <div className="detail-stat blue">
            <div className="detail-stat-label">Hashrate</div>
            <div className="detail-stat-value blue">{miner.hashrate}</div>
          </div>
          <div className="detail-stat green">
            <div className="detail-stat-label">Uptime</div>
            <div className="detail-stat-value green">{miner.uptime}%</div>
          </div>
          <div className="detail-stat orange">
            <div className="detail-stat-label">Dagelijks</div>
            <div className="detail-stat-value orange">{miner.dailyEarnings.toFixed(6)} BTC</div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1f2937', marginBottom: '1rem' }}>
            Geaccumuleerde Rewards
          </div>
          <div className="reward-box">
            <div className="reward-btc-lg">{miner.accumulatedBTC.toFixed(6)} BTC</div>
            <div className="reward-eur-lg">
              €{eur.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem' }}>
          <div className="shareholders-title">
            Shareholder Verdeling ({shareholderCount})
          </div>
          <div style={{ 
            maxHeight: shareholderCount > 5 ? '500px' : 'none', 
            overflowY: shareholderCount > 5 ? 'auto' : 'visible',
            paddingRight: shareholderCount > 5 ? '0.5rem' : '0'
          }}>
            {miner.shareholders.map((sh, i) => (
              <div key={i} className="shareholder-card">
                <div className="shareholder-header">
                  <div className="shareholder-name">{sh.name}</div>
                  <div className="shareholder-percent">{sh.percentage}%</div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${sh.percentage}%` }}></div>
                </div>
                <div className="shareholder-amounts">
                  <div>
                    <div className="amount-label">BTC Aandeel</div>
                    <div className="amount-value">{sh.btcShare?.toFixed(6) || '0.000000'}</div>
                  </div>
                  <div>
                    <div className="amount-label">EUR Waarde</div>
                    <div className="amount-value">
                      €{sh.eurShare?.toLocaleString('nl-NL', { minimumFractionDigits: 2 }) || '0.00'}
                    </div>
                  </div>
                </div>
                <div style={{ 
                  marginTop: '0.5rem', 
                  fontSize: '0.75rem', 
                  color: '#6b7280',
                  fontFamily: 'monospace',
                  wordBreak: 'break-all'
                }}>
                  📍 {sh.walletAddress}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function Shareholders({ shareholders, DATA }: { shareholders: Shareholder[]; DATA: typeof SHAREHOLDER_CONFIG }) {
  return (
    <>
      <div className="section-title">Shareholder Overzicht</div>
      <div className="sh-grid">
        {shareholders.map((sh, i) => (
          <div key={i} className="sh-card">
            <div className="sh-header">
              <div className="sh-name">{sh.name}</div>
              <div className="sh-icon">👤</div>
            </div>
            <div className="sh-box orange">
              <div className="sh-label">Totaal BTC</div>
              <div className="sh-value-orange">{sh.btc.toFixed(6)}</div>
            </div>
            <div className="sh-box green">
              <div className="sh-label">Totaal EUR</div>
              <div className="sh-value-green">
                €{sh.eur.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="sh-next">Volgende payout: {DATA.nextPayoutDate}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1f2937', marginBottom: '1rem' }}>
          Payout Geschiedenis
        </div>
        <table>
          <thead>
            <tr>
              <th>Datum</th>
              <th>BTC Bedrag</th>
              <th>EUR Waarde</th>
              <th>Transaction ID</th>
            </tr>
          </thead>
          <tbody>
            {DATA.payoutHistory.map((p, i) => (
              <tr key={i}>
                <td>{p.date}</td>
                <td style={{ fontWeight: 600 }}>{p.amount.toFixed(6)} BTC</td>
                <td>€{p.eur.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}</td>
                <td>
                  <a href="#" className="tx-link">
                    {p.txid}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
