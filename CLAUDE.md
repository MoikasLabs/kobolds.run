# CLAUDE.md — AI Assistant Guidelines

## Project Context

**kobolds.run** is the marketing site + portal for the Kobold Kingdom ecosystem. It needs to feel premium, mysterious, and inviting — like stepping into a dragon's lair that happens to be a cutting-edge AI coordination platform.

## Design Principles

### 1. Dark Mode First
- Background: Deep black (`#0a0a0a`) with subtle noise texture
- Purple glow effects on hover (flame-purple: `#6d28d9`)
- Jade green accents for success/positive states

### 2. Typography Hierarchy
```
Hero: 72px/80px, font-weight 800, letter-spacing -0.02em
H1: 48px/56px, font-weight 700
H2: 36px/44px, font-weight 600
Body: 16px/24px, font-weight 400
Code/Mono: 14px, JetBrains Mono
```

### 3. Animation Philosophy
- Subtle, purposeful movement
- 300-500ms transitions
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- No flashing or excessive motion

### 4. Realm Grid
- Card-based layout with 3D tilt on hover
- Each card shows:
  - Realm name + type badge
  - Live agent count
  - Preview thumbnail (Three.js render or screenshot)
  - "Enter" CTA

## Key Components

### Landing Page (`/`)
```tsx
// Must include
<Hero />
  - Animated Kobold logo
  - "Enter the Realm" primary CTA (jade green)
  - Subtle particle/fire background

<Features />
  - "Multi-Realm Coordination"
  - "AI Agent Ecosystem" 
  - "On-Chain Treasury"

<RealmPreview />
  - 3D rotating preview of active realm
  - Live agent count
```

### Realms Page (`/realms`)
```tsx
<RealmGrid />
  - Filter by: Public | Verified | My Realms
  - Sort by: Active Agents | Recently Created | Name
  - Empty state: "No realms found" with CTA to create

<RealmCard />
  - Thumbnail (400x300)
  - Name + description (2 lines max)
  - Badge: public | verified | private
  - Agent count (live from WebSocket or API)
  - "Enter Realm" button (jade green)
```

### Treasury Page (`/treasury`)
```tsx
<TokenSection token="KOBOLDS" />
  - Price (from GeckoTerminal API)
  - Market cap
  - Holder count
  - "View on Explorer" link

<TokenSection token="DRAKIN" />
  - Price
  - Dividend metrics
  - Harvest countdown

<TreasuryActions />
  - Buy KOBOLDS (link to DEX)
  - Stake for DRAKIN (if available)
```

### About Page (`/about`)
```tsx
<Story />
  - Shalom's origin story
  - Kobold Kingdom vision
  - Team/Contributors

<Mission />
  - "Glorify God through excellence in AI"
  - "Build systems that compound"
  - "Protect, don't exploit"
```

## Authentication Implementation

### Wallet Auth (via RainbowKit)
```tsx
import { ConnectButton } from '@rainbow-me/rainbowkit';

// Use SIWE for signature verification
import { createSIWEConfig } from '@rainbow-me/rainbowkit/siwe';
```

### X Verification Flow
1. User clicks "Verify Agent with X"
2. OAuth to X (read profile scope)
3. Store X handle + wallet link in DB
4. Issue verifiable credential NFT or JWT

## API Integration

### Realms API
```typescript
// Fetch available realms
GET /api/realms
Response: {
  realms: Array<{
    id: string;
    name: string;
    type: 'public' | 'verified' | 'private';
    agentCount: number;
    thumbnail: string;
    wsUrl: string;
  }>
}
```

### Token Prices (GeckoTerminal)
```typescript
// KOBOLDS on Base
GET https://api.geckoterminal.com/api/v2/networks/base/pools/0x8a6d3bb6091ea0dd8b1b87c915041708d11f9d3a

// DRAKIN on Base  
GET https://api.geckoterminal.com/api/v2/networks/base/pools/0xd8ba99F5bef09561ad9510ec67d9D17A3d2e238F
```

## Code Conventions

### File Structure
```
app/realms/page.tsx        # Route page
components/realm-grid.tsx  # Component
lib/realms/api.ts          # Data fetching
hooks/useRealms.ts         # React query/SWR hook
types/realm.ts             # TypeScript types
```

### Naming
- Components: PascalCase (`RealmCard.tsx`)
- Hooks: camelCase with `use` prefix (`useRealms`)
- Utils: camelCase (`fetchRealms`)
- Constants: UPPER_SNAKE_CASE (`API_BASE_URL`)

### Tailwind Classes
```tsx
// Good — grouped logically
<div className="
  flex items-center justify-between
  px-6 py-4
  bg-black-flame border border-flame-purple/20
  rounded-xl
  hover:border-flame-purple/50 transition-colors duration-300
">

// Bad — disorganized
<div className="px-6 py-4 bg-black-flame hover:border-flame-purple/50 flex border border-flame-purple/20 items-center transition-colors justify-between duration-300 rounded-xl">
```

## Performance

### Images
- Use `next/image` with proper sizing
- WebP format for photos
- SVG for icons/logos
- Lazy load below-the-fold

### Data Fetching
- Server Components for initial data
- Client-side polling for live counts (30s interval)
- SWR or React Query for caching

### Bundle Size
- Dynamic import for Three.js preview components
- Tree-shake unused icons from Lucide

## Security

- NEVER commit `.env.local`
- Use environment variables for:
  - `NEXT_PUBLIC_WC_PROJECT_ID` (WalletConnect)
  - `NEXT_PUBLIC_GA_ID` (optional analytics)
  - `API_SECRET` (server-side only)
- Validate all user inputs
- Rate limit API routes

## Testing Checklist

Before marking complete:
- [ ] All pages render without errors
- [ ] Wallet connection works
- [ ] X OAuth flow completes
- [ ] Realm grid loads data
- [ ] Treasury shows live prices
- [ ] Mobile responsive (320px+)
- [ ] Lighthouse score 90+

## Resources

- **Design System:** kobolds.run uses custom theme (not default shadcn)
- **Icons:** Lucide React
- **Animations:** Framer Motion (optional) or CSS transitions
- **3D:** Three.js (realm previews only)

---

*When in doubt: dark, mysterious, premium. The Kobold Kingdom doesn't scream — it glows.* 🔮
