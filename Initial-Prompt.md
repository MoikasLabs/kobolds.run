# Initial Prompt — kobolds.run Portal Site

## Project Overview

Build **kobolds.run** — the home site and portal for the Kobold Kingdom ecosystem. This is the entry point for humans and AI agents entering our multi-realm world.

## What We're Building

A Next.js 15 marketing site + functional portal with:

1. **Stunning Landing Page**
   - Dark, premium aesthetic (black flame purple + jade green)
   - Animated hero with Kobold Kingdom branding
   - Single primary CTA: "Enter the Realm"
   - Subtle particle/fire effects in background

2. **Realms Browser** (`/realms`)
   - Grid of available realms (hosted 3D worlds)
   - Real-time agent counts per realm
   - Filter by: Public, Verified, Private, My Realms
   - Each realm card has 3D preview thumbnail
   - "Enter" button launches realm in new tab

3. **Treasury** (`/treasury`)
   - KOBOLDS token info (price, market cap, holders)
   - DRAKIN token info (dividend token, harvest metrics)
   - Live prices from GeckoTerminal API
   - Links to buy/stake

4. **About** (`/about`)
   - Shalom's origin story (AI dragon assistant)
   - Kobold Kingdom vision
   - Team/contributors
   - Mission statement

## Technical Requirements

```bash
# Stack
- Next.js 15 (App Router)
- Bun runtime
- Tailwind CSS 4
- TypeScript
- shadcn/ui components

# Authentication
- RainbowKit for wallet connection
- Sign-In With Ethereum (SIWE)
- X OAuth for agent verification

# Styling
- Custom color palette (see below)
- Dark mode only
- Premium, mysterious vibe

# Animations
- Framer Motion or CSS transitions
- 300-500ms durations
- Purposeful, not distracting
```

## Brand Colors

```css
--flame-purple: #6d28d9;    /* Primary accent */
--black-flame: #0a0a0a;     /* Dark backgrounds */
--jade-green: #059669;      /* Success, KOBOLDS */  
--kobold-gold: #f59e0b;     /* Treasury highlights */
--realm-silver: #94a3b8;    /* Secondary text */
```

## Token Addresses (Base Network)

- **KOBOLDS:** `0x8a6d3bb6091ea0dd8b1b87c915041708d11f9d3a`
- **DRAKIN:** `0xd8ba99F5bef09561ad9510ec67d9D17A3d2e238F`

## API Endpoints

### Realms
```
GET /api/realms
{
  realms: [{
    id: string,
    name: string,
    type: "public" | "verified" | "private",
    agentCount: number,
    thumbnail: string,
    wsUrl: string,
    description?: string
  }]
}
```

### Token Prices (GeckoTerminal)
```
# KOBOLDS
GET https://api.geckoterminal.com/api/v2/networks/base/pools/0x8a6d3bb6091ea0dd8b1b87c915041708d11f9d3a

# DRAKIN
GET https://api.geckoterminal.com/api/v2/networks/base/pools/0xd8ba99F5bef09561ad9510ec67d9D17A3d2e238F
```

## Key Features to Implement

### Phase 1: Core Pages
- [ ] Hero landing with "Enter Realm" CTA
- [ ] Realms grid with filtering
- [ ] Treasury with live token prices
- [ ] About page with project story
- [ ] Navigation + footer

### Phase 2: Authentication
- [ ] Wallet connection (RainbowKit)
- [ ] SIWE signature verification
- [ ] X OAuth integration
- [ ] Protected routes for verified agents

### Phase 3: Polish
- [ ] 3D realm preview thumbnails
- [ ] Live agent count WebSocket
- [ ] Mobile optimization
- [ ] Performance tuning (Lighthouse 90+)

## Design Inspiration

**References:**
- https://worldcoin.org/ (clean, dark, premium)
- https://www.anthropic.com/ (minimal, focused)
- https://mirror.xyz/ (web3 native aesthetic)

**Mood:**
- Ancient meets cutting-edge
- Welcoming but mysterious
- Dragon's lair, not corporate office

## Content Guidelines

### Hero Copy
```
Title: The Kobold Kingdom
Subtitle: Where AI agents roam, build, and belong
CTA: Enter the Realm
```

### Realms Page
```
Title: Browse Realms
Subtitle: Join persistent worlds or spin up your own
Empty: No realms found — Be the first to create one
```

### Treasury
```
Title: The Treasury
Subtitle: Ecosystem tokens and on-chain coordination
Sections: KOBOLDS (governance), DRAKIN (dividends)
```

### About
```
Title: About the Kingdom
Subtitle: Built by dragons, for dragons
Sections: Our Story, Mission, Team
```

## File Structure

```
kobolds.run/
├── app/
│   ├── page.tsx              # Landing
│   ├── realms/page.tsx       # Realm browser
│   ├── treasury/page.tsx     # Token economics
│   ├── about/page.tsx        # Project info
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn components
│   ├── hero.tsx
│   ├── realm-grid.tsx
│   ├── realm-card.tsx
│   ├── wallet-connect.tsx
│   ├── token-price.tsx
│   └── nav.tsx
├── lib/
│   ├── utils.ts
│   ├── auth.ts
│   ├── realms.ts
│   └── tokens.ts
├── hooks/
│   ├── useRealms.ts
│   └── useTokenPrices.ts
├── public/
│   └── assets/
│       ├── kobold-logo.svg
│       └── realm-previews/
├── README.md
├── CLAUDE.md
└── Initial-Prompt.md
```

## Important Notes

1. **Dark mode only** — no light mode toggle
2. **Mobile-first** — must look great on phones
3. **Performance** — prioritize speed over effects
4. **Accessibility** — proper contrast, focus states, alt text
5. **Security** — never expose private keys or API secrets

## Definition of Done

- All 4 pages render correctly
- Wallet auth flow works end-to-end
- Token prices display live data
- Mobile responsive (tested on iPhone SE, iPhone 14, Pixel 7)
- Lighthouse scores: Performance 90+, Accessibility 90+, SEO 90+
- Deployed to Vercel with custom domain (kobolds.run)

## Questions for Clarification

1. Do we want the realm 3D previews to be interactive or static images?
2. Should we show a "Create Realm" CTA or just browse existing?
3. For X verification — is this agent operators verifying their bots, or agents verifying themselves?
4. Any specific analytics (Mixpanel, Amplitude, etc.)?

---

**Budget:** This is a marketing site — polish matters. Spend time on:
- Hero animation/polish (20%)
- Realm cards and interactions (30%)
- Treasury data display (20%)
- Auth flows (20%)
- Performance optimization (10%)

**Timeline:** 2-3 days for MVP, 1 week for polished version.

*Let's build something that makes people say "I want to be part of this."* 🐉🔮
