/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Profile } from "@/lib/profiles";
import { ProfileCard } from "./ProfileCard";

type SwipeDirection = "left" | "right";

export type SwipeResult = {
  profile: Profile;
  direction: SwipeDirection;
  velocity: number;
};

type SwipeDeckProps = {
  profiles: Profile[];
  currentIndex: number;
  onIndexChange: (next: number) => void;
  onSwipe: (result: SwipeResult) => void;
  disabled?: boolean;
};

const SWIPE_THRESHOLD = 120;

export function SwipeDeck({
  profiles,
  currentIndex,
  onIndexChange,
  onSwipe,
  disabled = false
}: SwipeDeckProps) {
  const [dragState, setDragState] = useState({
    x: 0,
    y: 0,
    rotation: 0,
    isDragging: false
  });
  const pointerOrigin = useRef({ x: 0, y: 0 });
  const dragStartTime = useRef<number | null>(null);

  const activeProfile = profiles[currentIndex];

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!activeProfile || disabled) return;
      dragStartTime.current = performance.now();
      pointerOrigin.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragState((prev) => ({ ...prev, isDragging: true }));
    },
    [activeProfile, disabled]
  );

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (!dragState.isDragging || !activeProfile || disabled) return;
    const deltaX = event.clientX - pointerOrigin.current.x;
    const deltaY = event.clientY - pointerOrigin.current.y;
    const newRotation = deltaX * 0.08;
    setDragState({
      x: deltaX,
      y: deltaY,
      rotation: newRotation,
      isDragging: true
    });
  }, [dragState.isDragging, activeProfile, disabled]);

  const resetDragState = useCallback(() => {
    setDragState({
      x: 0,
      y: 0,
      rotation: 0,
      isDragging: false
    });
  }, []);

  const animateSwipeAway = useCallback(
    (direction: SwipeDirection, velocity: number) => {
      const multiplier = direction === "right" ? 1 : -1;
      const finalX = multiplier * 1200;
      setDragState((prev) => ({
        x: finalX,
        y: prev.y,
        rotation: multiplier * 40,
        isDragging: false
      }));
      window.setTimeout(() => {
        onIndexChange(Math.min(currentIndex + 1, profiles.length));
        onSwipe({
          profile: activeProfile,
          direction,
          velocity
        });
        resetDragState();
      }, 220);
    },
    [activeProfile, currentIndex, onIndexChange, onSwipe, profiles.length, resetDragState]
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!dragState.isDragging || !activeProfile || disabled) return;
      const deltaX = event.clientX - pointerOrigin.current.x;
      const deltaY = event.clientY - pointerOrigin.current.y;
      const totalDistance = Math.hypot(deltaX, deltaY);
      const elapsed = dragStartTime.current
        ? Math.max(performance.now() - dragStartTime.current, 1)
        : 1;
      const velocity = totalDistance / elapsed;

      const direction: SwipeDirection | null =
        deltaX > SWIPE_THRESHOLD ? "right" : deltaX < -SWIPE_THRESHOLD ? "left" : null;

      if (direction) {
        animateSwipeAway(direction, velocity);
      } else {
        resetDragState();
      }
    },
    [dragState.isDragging, activeProfile, disabled, animateSwipeAway, resetDragState]
  );

  const handlePointerCancel = useCallback(() => {
    resetDragState();
  }, [resetDragState]);

  const deck = useMemo(
    () => profiles.slice(currentIndex, Math.min(currentIndex + 3, profiles.length)),
    [profiles, currentIndex]
  );

  return (
    <div className="relative aspect-[3/4] w-full max-w-md select-none">
      {deck.map((profile, index) => {
        const isActive = index === 0;
        return (
          <div key={profile.id} className="absolute inset-0">
            <ProfileCard
              profile={profile}
              offset={index}
              isActive={isActive}
              dragState={isActive ? dragState : undefined}
              onPointerDown={isActive ? handlePointerDown : undefined}
              onPointerMove={isActive ? handlePointerMove : undefined}
              onPointerUp={isActive ? handlePointerUp : undefined}
              onPointerLeave={isActive ? handlePointerCancel : undefined}
            />
          </div>
        );
      })}
      {!activeProfile && (
        <div className="glass-panel absolute inset-0 flex flex-col items-center justify-center p-10 text-center text-slate-100">
          <h2 className="text-2xl font-semibold">Out of profiles (for now)</h2>
          <p className="mt-3 text-sm text-slate-300">
            You&apos;ve swiped through everyone nearby. New profiles refresh every evening.
          </p>
        </div>
      )}
    </div>
  );
}
