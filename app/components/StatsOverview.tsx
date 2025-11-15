import { Profile } from "@/lib/profiles";

type StatsOverviewProps = {
  totalProfiles: number;
  currentIndex: number;
  likes: Profile[];
  passes: Profile[];
  boosts: Profile[];
};

export function StatsOverview({
  totalProfiles,
  currentIndex,
  likes,
  passes,
  boosts
}: StatsOverviewProps) {
  const remaining = Math.max(totalProfiles - currentIndex, 0);

  return (
    <section className="glass-panel mb-6 flex w-full max-w-md items-start justify-between px-6 py-5 text-slate-100">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400">Today&apos;s picks</p>
        <h1 className="mt-1 text-2xl font-semibold">Flare</h1>
        <p className="mt-2 text-sm text-slate-400">
          {remaining > 0 ? `${remaining} people nearby` : "Come back later for new people!"}
        </p>
      </div>
      <div className="flex gap-3">
        <StatPill label="Likes" value={likes.length} accent="bg-pink-500/20 text-pink-100" />
        <StatPill label="Passes" value={passes.length} accent="bg-blue-500/20 text-blue-100" />
        <StatPill label="Boosts" value={boosts.length} accent="bg-amber-500/20 text-amber-100" />
      </div>
    </section>
  );
}

type StatPillProps = {
  label: string;
  value: number;
  accent: string;
};

function StatPill({ label, value, accent }: StatPillProps) {
  return (
    <div className={`flex min-w-[70px] flex-col items-center rounded-2xl px-3 py-2 ${accent}`}>
      <span className="text-lg font-semibold">{value}</span>
      <span className="text-xs uppercase tracking-wide opacity-80">{label}</span>
    </div>
  );
}
