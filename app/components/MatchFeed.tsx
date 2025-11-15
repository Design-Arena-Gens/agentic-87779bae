import Image from "next/image";
import { Profile } from "@/lib/profiles";

type MatchFeedProps = {
  likes: Profile[];
  passes: Profile[];
  boosts: Profile[];
};

export function MatchFeed({ likes, passes, boosts }: MatchFeedProps) {
  return (
    <section className="glass-panel mt-10 w-full max-w-md overflow-hidden rounded-3xl p-6 text-slate-100">
      <header className="flex items-center justify-between text-sm uppercase tracking-wide text-slate-400">
        <span>Connections</span>
        <span>
          {likes.length} likes · {passes.length} passes · {boosts.length} boosts
        </span>
      </header>
      <div className="mt-4 grid gap-4">
        {likes.length === 0 && passes.length === 0 && boosts.length === 0 && (
          <p className="text-sm text-slate-400">
            Start swiping to see your matches, passes, and boosts in real-time.
          </p>
        )}
        {likes.map((profile) => (
          <article
            key={`like-${profile.id}`}
            className="flex items-start gap-4 rounded-2xl border border-pink-500/20 bg-pink-500/10 p-4"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-white/10">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="48px"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-semibold text-pink-100">{profile.name}</h3>
              <p className="text-sm text-pink-50/80">You liked each other! Say hi 👋</p>
            </div>
          </article>
        ))}
        {boosts.map((profile) => (
          <article
            key={`boost-${profile.id}`}
            className="flex items-start gap-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-amber-200/20">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="48px"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-semibold text-amber-100">{profile.name}</h3>
              <p className="text-sm text-amber-100/80">
                You sent a boost — they&apos;ll see you first in their deck.
              </p>
            </div>
          </article>
        ))}
        {passes.map((profile) => (
          <article
            key={`pass-${profile.id}`}
            className="flex items-start gap-4 rounded-2xl border border-slate-600/40 bg-slate-800/50 p-4"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-slate-700/60">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="48px"
                className="object-cover opacity-80"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-semibold text-slate-100">{profile.name}</h3>
              <p className="text-sm text-slate-400">You passed — we&apos;ll show fewer like this.</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
