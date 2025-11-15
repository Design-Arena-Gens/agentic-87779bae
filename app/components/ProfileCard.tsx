import type { PointerEventHandler } from "react";
import Image from "next/image";
import { Profile } from "@/lib/profiles";

type ProfileCardProps = {
  profile: Profile;
  offset?: number;
  isActive?: boolean;
  dragState?: {
    x: number;
    y: number;
    rotation: number;
    isDragging: boolean;
  };
  onPointerDown?: PointerEventHandler<HTMLElement>;
  onPointerMove?: PointerEventHandler<HTMLElement>;
  onPointerUp?: PointerEventHandler<HTMLElement>;
  onPointerLeave?: PointerEventHandler<HTMLElement>;
};

export function ProfileCard({
  profile,
  offset = 0,
  isActive = false,
  dragState,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave
}: ProfileCardProps) {
  const translateScale = Math.max(0.88, 1 - offset * 0.06);
  const translateY = offset * 22;
  const opacity = Math.max(0, 1 - offset * 0.25);
  const { x = 0, y = 0, rotation = 0, isDragging = false } = dragState ?? {};

  return (
    <article
      className="absolute inset-0 flex items-end justify-center overflow-hidden rounded-[32px] bg-slate-900 text-white shadow-2xl transition-all duration-500 will-change-transform"
      style={{
        transform: isActive
          ? `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`
          : `translate3d(0, ${translateY}px, 0) scale(${translateScale})`,
        opacity: isActive ? 1 : opacity,
        zIndex: 50 - offset,
        boxShadow: isActive
          ? "0 35px 80px rgba(15,23,42,0.65)"
          : "0 15px 40px rgba(15,23,42,0.4)",
        cursor: isActive ? (isDragging ? "grabbing" : "grab") : "default"
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
    >
      <div className="relative h-full w-full no-select">
        <Image
          src={profile.image}
          alt={profile.name}
          fill
          sizes="(max-width: 768px) 90vw, 400px"
          priority={offset === 0}
          className="object-cover transition-transform duration-500"
          style={{
            transform: isActive ? `scale(${isDragging ? 1.02 : 1})` : "scale(1)"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-8">
          <header className="flex items-center gap-4">
            <h2 className="text-3xl font-semibold leading-none">
              {profile.name}
              <span className="ml-2 text-2xl font-normal text-slate-200">
                {profile.age}
              </span>
            </h2>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm">
              {profile.matchRate}% match
            </span>
          </header>
          <p className="mt-3 text-base text-slate-200">{profile.bio}</p>
          <p className="mt-2 text-sm text-slate-300">📍 {profile.location}</p>
          <section className="mt-4 flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-100"
              >
                {interest}
              </span>
            ))}
          </section>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-100">
            <p className="font-medium text-slate-50">Prompt:</p>
            <p className="mt-1 text-slate-200">{profile.prompt}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
