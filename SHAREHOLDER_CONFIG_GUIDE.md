# 📝 Shareholder Configuratie Guide

## Overzicht

Het Bitkoning Mining Dashboard gebruikt een centraal configuratiebestand (`lib/config.ts`) om miners en shareholders te beheren. Dit maakt het eenvoudig om:

- ✅ Onbeperkt aantal miners toe te voegen
- ✅ Onbeperkt aantal shareholders per miner
- ✅ Percentages automatisch valideren
- ✅ BTC/EUR shares automatisch berekenen
- ✅ Echte Bitcoin wallet adressen gebruiken

## 🎯 Belangrijkste Features

### 1. **Flexibel Aantal Shareholders**
Het systeem ondersteunt elk scenario:
- **Dedicated miner**: 1 shareholder (100%)
- **Partnership**: 2 shareholders (50/50 of andere verdeling)
- **Small community**: 3-5 shareholders
- **Large community**: 10+ shareholders

### 2. **Automatische Validatie**
- Percentages moeten optellen tot 100% per miner
- Wallet adressen moeten geldig zijn
- Warnings worden getoond bij configuratiefouten

### 3. **Automatische Berekeningen**
BTC en EUR shares worden automatisch berekend op basis van:
- Accumulated BTC van de miner
- Percentage van elke shareholder
- Huidige BTC prijs

## 🔧 Configuratie Aanpassen

### Bestand Locatie
```
bitkoning-dashboard/
└── lib/
    └── config.ts    ← HIER configureer je alles
```

### Voorbeeld: Miner Toevoegen

```typescript
{
  id: 5,  // Uniek ID
  name: 'Nieuwe Miner',
  hashrate: '100 TH/s',
  status: 'active',
  uptime: 99.5,
  dailyEarnings: 0.00167,      // BTC per dag
  monthlyEarnings: 0.0485,     // BTC per maand
  accumulatedBTC: 0.1023,      // Totaal accumulated
  shareholders: [
    { 
      name: 'Shareholder X', 
      walletAddress: 'bc1q...eigenadres', 
      percentage: 60 
    },
    { 
      name: 'Shareholder Y', 
      walletAddress: 'bc1q...anderadres', 
      percentage: 40 
    },
  ],
}
```

### Voorbeeld: Shareholder Toevoegen aan Bestaande Miner

```typescript
shareholders: [
  { name: 'Bestaande 1', walletAddress: 'bc1q...', percentage: 40 },
  { name: 'Bestaande 2', walletAddress: 'bc1q...', percentage: 35 },
  // ⬇️ NIEUWE SHAREHOLDER
  { name: 'Nieuwe Shareholder', walletAddress: 'bc1q...nieuw', percentage: 25 },
]
```

**Let op**: Percentages moeten nog steeds optellen tot 100%!

## 📊 Huidige Configuratie

Het dashboard bevat momenteel **4 miners** als voorbeelden:

### 1. **Community Miner Alpha** (10 shareholders)
- Toont hoe grote community miners werken
- 10 verschillende shareholders met verschillende percentages
- Scrollable lijst in detail view

### 2. **Partnership Miner Beta** (2 shareholders)
- 50/50 verdeling tussen 2 partners
- Simpelste vorm van gedeelde miner

### 3. **Dedicated Miner Gamma** (1 shareholder)
- 100% ownership door één persoon/bedrijf
- Geen verdeling nodig

### 4. **Small Community Miner Delta** (5 shareholders)
- Mid-size community
- Verschillende percentages (25%, 25%, 20%, 20%, 10%)

## 🔄 Van Fictief naar Productie

### Stap 1: f2pool API Integratie
Vervang de hardcoded mining data met live f2pool API calls:

```typescript
// In plaats van:
dailyEarnings: 0.00142,
monthlyEarnings: 0.0412,
accumulatedBTC: 0.0856,

// Gebruik:
const minerData = await fetchF2PoolAPI(minerId)
dailyEarnings: minerData.daily_earnings,
monthlyEarnings: minerData.monthly_earnings,
accumulatedBTC: minerData.accumulated,
```

### Stap 2: Database voor Shareholder Management
Gebruik Supabase of PostgreSQL:

```sql
CREATE TABLE miners (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  hashrate VARCHAR(50),
  status VARCHAR(20),
  -- etc
);

CREATE TABLE shareholders (
  id SERIAL PRIMARY KEY,
  miner_id INTEGER REFERENCES miners(id),
  name VARCHAR(255),
  wallet_address VARCHAR(100),
  percentage DECIMAL(5,2)
);
```

### Stap 3: Admin Interface (Optioneel)
Bouw een admin panel om shareholders toe te voegen zonder code te editen:

```typescript
// pages/admin/shareholders.tsx
function AdminShareholderManager() {
  const addShareholder = async (minerId, data) => {
    // Validate percentage
    // Check if total = 100%
    // Add to database
  }
  
  return (
    <form onSubmit={addShareholder}>
      <input name="name" placeholder="Shareholder name" />
      <input name="wallet" placeholder="Bitcoin address" />
      <input name="percentage" type="number" />
      <button>Add Shareholder</button>
    </form>
  )
}
```

## ⚠️ Validatie & Errors

Het systeem valideert automatisch:

### ✅ Wat wordt gecheckt:
1. **Percentages tellen op tot 100%** per miner
2. **Wallet adressen zijn ingevuld** (minimaal 20 karakters)
3. **Elke miner heeft minimaal 1 shareholder**

### 🔴 Error Voorbeelden:

**Fout percentage:**
```
❌ Community Miner Alpha: Percentages tellen op tot 95% (moet 100% zijn)
```

**Ongeldige wallet:**
```
❌ Partnership Miner Beta - Partner A: Ongeldige wallet address
```

Errors worden prominent getoond bovenaan het dashboard.

## 🧪 Testing

### Test je configuratie lokaal:

```bash
npm run dev
```

Open http://localhost:3000

Kijk of:
- ✅ Alle miners verschijnen
- ✅ Shareholder counts kloppen
- ✅ Percentages optellen tot 100%
- ✅ Geen rode error alerts verschijnen

### Debug Mode:

Open de browser console (F12) om configuratie errors te zien:
```javascript
Configuration errors: [
  "Community Miner Alpha: Percentages tellen op tot 95%"
]
```

## 🚀 Production Deployment

### Update Configuratie op Vercel:

**Methode 1: Via CLI**
```bash
# Edit lib/config.ts
git add lib/config.ts
git commit -m "Update: Shareholders configuration"
git push

# Vercel deployed automatisch!
```

**Methode 2: Via Vercel Dashboard**
1. Push naar GitHub
2. Vercel detecteert wijzigingen automatisch
3. Nieuwe versie is live in 2-3 minuten

## 📞 Support & Troubleshooting

### Veelvoorkomende Problemen:

**Q: Percentages kloppen niet**
A: Check of alle percentages per miner optellen tot exact 100%

**Q: Shareholder verdwijnt niet na verwijderen**
A: Vergeet niet te rebuilden en te deployen

**Q: Wallet adressen worden afgekort**
A: Normaal! Volledige adressen zijn zichtbaar in miner detail view

**Q: Kan ik shareholders dynamisch toevoegen?**
A: Momenteel via config file. Voor dynamisch beheer bouw je een admin interface + database

## 🎉 Best Practices

1. **Test lokaal eerst** voordat je deployed
2. **Valideer wallet adressen** voordat je ze toevoegt
3. **Backup je config** voordat je grote wijzigingen maakt
4. **Gebruik duidelijke namen** voor shareholders
5. **Documenteer custom percentages** (bijv. waarom 15% en niet 20%)

---

**Vragen? Check de volledige README.md voor meer info!**
