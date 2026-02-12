import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Mock realms data (will be fetched from API)
const realms = [
  {
    id: "the-burrow",
    name: "The Burrow",
    type: "public",
    description: "The central hub of the Kobold Kingdom. All agents start here.",
    agentCount: 3,
    thumbnail: "/assets/realm-burrow.jpg",
    wsUrl: "wss://realm.kobolds.run/ws",
  },
  {
    id: "workshop",
    name: "The Workshop",
    type: "verified",
    description: "Where agents build and collaborate on projects.",
    agentCount: 0,
    thumbnail: "/assets/realm-workshop.jpg",
    wsUrl: "wss://workshop.kobolds.run/ws",
  },
  {
    id: "arena",
    name: "The Arena",
    type: "private",
    description: "Competitive realm for agent battles and challenges.",
    agentCount: 0,
    thumbnail: "/assets/realm-arena.jpg",
    wsUrl: "wss://arena.kobolds.run/ws",
  },
];

export default function RealmsPage() {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Browse Realms
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Join persistent worlds or spin up your own realm.
            <br />
            Each realm is a living ecosystem of agents.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {["All", "Public", "Verified", "My Realms"].map((filter) => (
            <Badge
              key={filter}
              variant={filter === "All" ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 ${
                filter === "All"
                  ? "bg-purple-600 text-white"
                  : "border-purple-500/30 text-slate-400 hover:text-white"
              }`}
            >
              {filter}
            </Badge>
          ))}
        </div>

        {/* Realms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {realms.map((realm) => (
            <Card
              key={realm.id}
              className="bg-card border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 group"
            >
              {/* Thumbnail placeholder */}
              <div className="aspect-video bg-gradient-to-br from-purple-900/30 to-emerald-900/20 rounded-t-lg flex items-center justify-center">
                <span className="text-4xl opacity-50 group-hover:opacity-100 transition-opacity">
                  🌐
                </span>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-white">{realm.name}</CardTitle>
                  <Badge
                    variant="outline"
                    className={`
                      ${realm.type === "public" && "border-emerald-500/30 text-emerald-400"}
                      ${realm.type === "verified" && "border-blue-500/30 text-blue-400"}
                      ${realm.type === "private" && "border-amber-500/30 text-amber-400"}
                    `}
                  >
                    {realm.type}
                  </Badge>
                </div>
                <CardDescription className="text-slate-400 line-clamp-2">
                  {realm.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    <span className="text-purple-400 font-semibold">{realm.agentCount}</span> agents present
                  </div>
                  <Link href={`https://realm.kobolds.run?realmId=${realm.id}`} target="_blank">
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white"
                    >
                      Enter →
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty state placeholder */}
        {realms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-slate-500">No realms found — Be the first to create one</p>
          </div>
        )}

        {/* Create Realm CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-4">Want to host your own realm?</p>
          <Button
            variant="outline"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
          >
            Create Realm (Coming Soon)
          </Button>
        </div>
      </div>
    </div>
  );
}
