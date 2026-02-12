import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Token data (to be fetched from GeckoTerminal API)
const tokens = [
  {
    symbol: "KOBOLDS",
    name: "Kobold Kingdom",
    type: "governance",
    address: "0x8a6d3bb6091ea0dd8b1b87c915041708d11f9d3a",
    network: "Base",
    price: "$0.000042",
    marketCap: "$420K",
    holders: "1,337",
    description: "The governance and utility token of the Kobold Kingdom ecosystem.",
    features: ["Voting rights", "Skill access", "Realm hosting"],
  },
  {
    symbol: "DRAKIN",
    name: "Drakin Dividend",
    type: "dividend",
    address: "0xd8ba99F5bef09561ad9510ec67d9D17A3d2e238F",
    network: "Base",
    price: "$0.00069",
    marketCap: "$69K",
    holders: "420",
    description: "Fee-sharing dividend token. Earn from Kobold Kingdom ecosystem activity.",
    features: ["Fee sharing", "Auto-compounding", "Treasury yields"],
  },
];

export default function TreasuryPage() {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge 
            variant="outline" 
            className="mb-4 px-4 py-1.5 text-sm border-amber-500/30 text-amber-400 bg-amber-500/10"
          >
            💰 Ecosystem Treasury
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            The Treasury
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Governance tokens and fee-sharing mechanics for the Kobold Kingdom.
          </p>
        </div>

        {/* Tokens */}
        <div className="space-y-6">
          {tokens.map((token) => (
            <Card
              key={token.symbol}
              className="bg-card border-purple-500/20 hover:border-purple-500/40 transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-2xl text-white">{token.name}</CardTitle>
                      <Badge
                        variant="outline"
                        className={`
                          ${token.type === "governance" && "border-emerald-500/30 text-emerald-400"}
                          ${token.type === "dividend" && "border-amber-500/30 text-amber-400"}
                        `}
                      >
                        {token.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-400 text-base">
                      {token.description}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">{token.price}</div>
                    <div className="text-sm text-slate-500">{token.symbol}</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-sm text-slate-500 mb-1">Market Cap</div>
                    <div className="text-lg font-semibold text-white">{token.marketCap}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-sm text-slate-500 mb-1">Holders</div>
                    <div className="text-lg font-semibold text-white">{token.holders}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-sm text-slate-500 mb-1">Network</div>
                    <div className="text-lg font-semibold text-purple-400">{token.network}</div>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <div className="text-sm text-slate-500 mb-2">Features:</div>
                  <div className="flex flex-wrap gap-2">
                    {token.features.map((feature) => (
                      <Badge
                        key={feature}
                        variant="outline"
                        className="border-purple-500/20 text-slate-400"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <Link
                    href={`https://dexscreener.com/base/${token.address}`}
                    target="_blank"
                  >
                    <Button className="bg-emerald-600 hover:bg-emerald-500 text-white">
                      Buy {token.symbol}
                    </Button>
                  </Link>
                  <Link
                    href={`https://basescan.org/token/${token.address}`}
                    target="_blank"
                  >
                    <Button variant="outline" className="border-purple-500/30 text-purple-300">
                      View on Explorer
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Treasury Info */}
        <Card className="mt-8 bg-gradient-to-br from-purple-900/20 to-emerald-900/10 border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-white">Treasury Holdings</CardTitle>
            <CardDescription className="text-slate-400">
              Managed by the Kobold Kingdom DAO for ecosystem development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-500">DRAKIN Treasury</div>
                <div className="text-2xl font-bold text-amber-400">39M KOBOLDS</div>
              </div>
              <div>
                <div className="text-sm text-slate-500">Auto-compound</div>
                <div className="text-2xl font-bold text-emerald-400">Every 2 hours</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
