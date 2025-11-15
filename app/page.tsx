'use client';

import { useCallback, useState } from "react";
import { sampleProfiles, type Profile } from "@/lib/profiles";
import { SwipeDeck, type SwipeResult } from "./components/SwipeDeck";
import { ActionBar } from "./components/ActionBar";
import { MatchFeed } from "./components/MatchFeed";
import { StatsOverview } from "./components/StatsOverview";

type HistoryAction = {
  profile: Profile;
  action: "like" | "pass" | "boost";
};

export default function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likes, setLikes] = useState<Profile[]>([]);
  const [passes, setPasses] = useState<Profile[]>([]);
  const [boosts, setBoosts] = useState<Profile[]>([]);
  const [history, setHistory] = useState<HistoryAction[]>([]);

  const profiles = sampleProfiles;
  const activeProfile = profiles[currentIndex];

  const appendHistory = useCallback((entry: HistoryAction) => {
    setHistory((prev) => [...prev, entry]);
  }, []);

  const handleDeckSwipe = useCallback(
    (result: SwipeResult) => {
      const action = result.direction === "right" ? "like" : "pass";
      appendHistory({ profile: result.profile, action });
      if (action === "like") {
        setLikes((prev) => (prev.find((item) => item.id === result.profile.id) ? prev : [...prev, result.profile]));
      } else {
        setPasses((prev) =>
          prev.find((item) => item.id === result.profile.id) ? prev : [...prev, result.profile]
        );
      }
    },
    [appendHistory]
  );

  const handleManualSwipe = useCallback(
    (direction: "left" | "right") => {
      if (!activeProfile) return;
      setCurrentIndex((prev) => Math.min(prev + 1, profiles.length));
      const action = direction === "right" ? "like" : "pass";
      appendHistory({ profile: activeProfile, action });
      if (direction === "right") {
        setLikes((prev) => (prev.find((item) => item.id === activeProfile.id) ? prev : [...prev, activeProfile]));
      } else {
        setPasses((prev) => (prev.find((item) => item.id === activeProfile.id) ? prev : [...prev, activeProfile]));
      }
    },
    [activeProfile, appendHistory, profiles.length]
  );

  const handleBoost = useCallback(() => {
    if (!activeProfile) return;
    setCurrentIndex((prev) => Math.min(prev + 1, profiles.length));
    appendHistory({ profile: activeProfile, action: "boost" });
    setBoosts((prev) => (prev.find((item) => item.id === activeProfile.id) ? prev : [...prev, activeProfile]));
  }, [activeProfile, appendHistory, profiles.length]);

  const handleRewind = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0 || currentIndex === 0) return prev;
      const last = prev[prev.length - 1];
      setCurrentIndex((index) => Math.max(index - 1, 0));
      if (last.action === "like") {
        setLikes((state) => state.filter((item) => item.id !== last.profile.id));
      } else if (last.action === "pass") {
        setPasses((state) => state.filter((item) => item.id !== last.profile.id));
      } else if (last.action === "boost") {
        setBoosts((state) => state.filter((item) => item.id !== last.profile.id));
      }
      return prev.slice(0, -1);
    });
  }, [currentIndex]);

  return (
    <main className="flex min-h-dvh flex-col items-center px-4 pb-16 pt-12 sm:px-0">
      <StatsOverview
        totalProfiles={profiles.length}
        currentIndex={currentIndex}
        likes={likes}
        passes={passes}
        boosts={boosts}
      />
      <SwipeDeck
        profiles={profiles}
        currentIndex={currentIndex}
        onIndexChange={setCurrentIndex}
        onSwipe={handleDeckSwipe}
      />
      <ActionBar
        onSkip={() => handleManualSwipe("left")}
        onLike={() => handleManualSwipe("right")}
        onRewind={handleRewind}
        onBoost={handleBoost}
        canRewind={history.length > 0 && currentIndex > 0}
        disabled={!activeProfile}
      />
      <MatchFeed likes={likes} passes={passes} boosts={boosts} />
    </main>
  );
}
