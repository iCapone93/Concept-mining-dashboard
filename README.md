# Bitkoning Mining Dashboard

Een professioneel Bitcoin mining rewards distribution dashboard voor f2pool met automatische shareholder verdeling.

## 🚀 Features

- **Real-time Mining Statistics**: Hashrate, uptime, en earnings per miner
- **Shareholder Management**: Geautomatiseerde verdeling van rewards per shareholder
- **Payout Tracking**: Geschiedenis van alle payouts met blockchain transaction links
- **Emergency Payout Trigger**: Automatische payout bij €10.000+ per miner
- **Responsive Design**: Werkt perfect op desktop, tablet en mobiel
- **Modern UI**: Clean interface met gradient cards en smooth animations

## 📋 Project Structuur

```
bitkoning-dashboard/
├── app/
│   ├── globals.css          # Alle CSS styling
│   ├── layout.tsx            # Root layout component
│   └── page.tsx              # Main dashboard component
├── package.json              # Dependencies
├── next.config.js            # Next.js configuratie
├── tsconfig.json             # TypeScript configuratie
└── README.md                 # Deze file
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Custom CSS (geen dependencies!)
- **Deployment**: Vercel (optimaal voor Next.js)

## 🌐 Deployment naar Vercel

### Optie 1: Via Vercel CLI (Snelst)

1. **Installeer Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login bij Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy het project**:
   ```bash
   cd bitkoning-dashboard
   vercel
   ```

4. **Beantwoord de vragen**:
   - Set up and deploy? → Yes
   - Which scope? → Kies je account
   - Link to existing project? → No
   - Project name? → bitkoning-mining-dashboard (of eigen naam)
   - Directory? → ./ (druk Enter)
   - Override settings? → No

5. **Productie deployment**:
   ```bash
   vercel --prod
   ```

Je krijgt direct een live URL zoals: `https://bitkoning-mining-dashboard.vercel.app`

### Optie 2: Via Vercel Dashboard (Makkelijkst)

1. **Push code naar GitHub**:
   ```bash
   cd bitkoning-dashboard
   git init
   git add .
   git commit -m "Initial commit: Bitkoning mining dashboard"
   git branch -M main
   git remote add origin https://github.com/JOUW-USERNAME/bitkoning-dashboard.git
   git push -u origin main
   ```

2. **Ga naar [vercel.com](https://vercel.com)**

3. **Klik op "Add New Project"**

4. **Import je GitHub repository**

5. **Vercel detecteert automatisch Next.js**:
   - Framework Preset: Next.js ✅
   - Build Command: `next build` ✅
   - Output Directory: `.next` ✅

6. **Klik "Deploy"**

In 2-3 minuten is je dashboard live!

## 🔧 Lokale Development

Als je eerst lokaal wilt testen:

```bash
cd bitkoning-dashboard

# Installeer dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## 📊 Fictieve Data

Het dashboard gebruikt momenteel fictieve data voor demonstratie:

- **3 Miners**: Alpha (85 TH/s), Beta (92 TH/s), Gamma (78 TH/s)
- **3 Shareholders**: A, B, C met verschillende percentages
- **BTC Prijs**: €94.850
- **Payout History**: 3 maanden geschiedenis

## 🔄 Volgende Stappen

Om dit dashboard in productie te gebruiken:

1. **f2pool API integratie**: Vervang fictieve data met live f2pool API calls
2. **Database setup**: Supabase of PostgreSQL voor shareholder & payout data
3. **n8n workflows**: Automatisering van data collection en payouts
4. **Authenticatie**: Beveilig shareholder views met login
5. **Bitcoin wallet integratie**: Voor echte payout transactions

## 📝 Licentie

© 2025 Bitkoning.nl - Alle rechten voorbehouden

## 🤝 Support

Voor vragen of ondersteuning, neem contact op via bitkoning.nl
