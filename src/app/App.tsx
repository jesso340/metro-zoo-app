import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import {
  Bot,
  CalendarClock,
  Camera,
  Flame,
  Gift,
  Home,
  MessageCircle,
  PlayCircle,
  QrCode,
  Sparkles,
  Star,
  Trophy,
  UserRound,
  X,
} from "lucide-react";

type View = "landing" | "portal" | "video";
type Tab = "home" | "perks" | "events" | "profile";
type OnboardingStep = 0 | 1 | 2;

function AgentBubble({
  view,
  onOpenVideo,
}: {
  view: View;
  onOpenVideo: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [name] = useState("Grace");
  const [messages, setMessages] = useState<string[]>([
    "Hi Grace! I am your Metro Zoo concierge. Ask me anything.",
  ]);
  const [showPortalPrompt, setShowPortalPrompt] = useState(false);

  useEffect(() => {
    if (view === "portal") {
      const timer = setTimeout(() => {
        setShowPortalPrompt(true);
        setMessages((prev) => [
          ...prev,
          "Hey Grace! You are 2 days away from a Milestone Reward. Want to see the new Zebra foal live?",
        ]);
      }, 1200);
      return () => clearTimeout(timer);
    }
    setShowPortalPrompt(false);
    return undefined;
  }, [view]);

  const askAboutTiers = () => {
    setMessages((prev) => [
      ...prev,
      "Sure I can help with that, I will need to learn more about you before getting started.",
    ]);
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl"
        >
          <MessageCircle size={24} />
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-24 right-5 z-40 h-[460px] w-[320px] overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Bot size={16} />
                <p className="text-sm font-semibold">AI Concierge</p>
              </div>
              <button onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="h-[330px] space-y-3 overflow-y-auto bg-emerald-50 p-3">
              {messages.map((message, idx) => (
                <div
                  key={`${message}-${idx}`}
                  className="rounded-xl border border-emerald-100 bg-white p-2 text-xs text-slate-700"
                >
                  {message}
                </div>
              ))}
              {showPortalPrompt && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-2 text-xs">
                  <p className="mb-2 font-medium text-slate-700">
                    See Zebra foal live stream now?
                  </p>
                  <button
                    onClick={() => {
                      onOpenVideo();
                      setOpen(false);
                    }}
                    className="rounded-lg bg-emerald-600 px-3 py-1 text-white"
                  >
                    Yes
                  </button>
                </div>
              )}
            </div>
            <div className="flex gap-2 border-t border-emerald-100 p-3">
              <button
                onClick={askAboutTiers}
                className="rounded-lg border border-emerald-200 px-2 py-1 text-xs text-emerald-700"
              >
                Ask about tiers
              </button>
              <p className="self-center text-[11px] text-slate-500">Personalized for {name}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MemberEngagement({
  streakCount,
  points,
  onSuccess,
}: {
  streakCount: number;
  points: number;
  onSuccess: () => void;
}) {
  const [watching, setWatching] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    if (!watching) return undefined;
    if (timeLeft === 0) {
      setWatching(false);
      onSuccess();
      return undefined;
    }
    const interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [watching, timeLeft, onSuccess]);

  const startWatch = () => {
    setTimeLeft(10);
    setWatching(true);
  };

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Member Engagement</h3>
        <span className="text-xs text-slate-500">{points} points</span>
      </div>
      <div className="rounded-xl bg-emerald-50 p-3">
        <p className="text-sm font-semibold text-slate-800">Live Event: Baby Penguin Hatching</p>
        <p className="mt-1 text-xs text-slate-600">
          Keep your streak active even when you cannot attend in-person.
        </p>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-slate-700">Current streak: {streakCount} days</p>
          {watching ? (
            <p className="text-xs font-semibold text-emerald-700">Watching... {timeLeft}s</p>
          ) : (
            <button
              onClick={startWatch}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs text-white"
            >
              Watch Live
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Onboarding({
  onComplete,
}: {
  onComplete: (interest: string) => void;
}) {
  const [step, setStep] = useState<OnboardingStep>(0);
  const [familySize, setFamilySize] = useState("Family of 4");
  const [frequency, setFrequency] = useState("Twice a month");
  const [interest, setInterest] = useState("Penguins and conservation");

  const canProceed = useMemo(
    () => familySize && frequency && interest,
    [familySize, frequency, interest],
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">Metro Zoo: Living Membership</h1>
        <p className="mt-1 text-sm text-slate-600">
          A social-style zoo membership experience with your AI concierge.
        </p>
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
        <p className="mb-3 text-sm font-semibold text-slate-900">AI Concierge Onboarding</p>
        <p className="mb-3 rounded-xl bg-emerald-50 p-3 text-xs text-slate-700">
          Sure I can help with that, I will need to learn more about you before getting started.
        </p>

        {step === 0 && (
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Family size</label>
            <select
              value={familySize}
              onChange={(e) => setFamilySize(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-2 text-sm"
            >
              <option>Individual</option>
              <option>Couple</option>
              <option>Family of 4</option>
              <option>Family of 5+</option>
            </select>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Visit frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-2 text-sm"
            >
              <option>Once a month</option>
              <option>Twice a month</option>
              <option>Weekly</option>
              <option>Seasonal trips</option>
            </select>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Conservation interests</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-2 text-sm"
            >
              <option>Penguins and conservation</option>
              <option>Marine life rescue</option>
              <option>Big cats habitat protection</option>
              <option>Zoo education programs</option>
            </select>
          </div>
        )}

        <div className="mt-4 flex justify-between">
          <button
            onClick={() => setStep((prev) => Math.max(0, (prev - 1) as OnboardingStep))}
            className="rounded-lg border border-slate-200 px-3 py-1 text-xs"
          >
            Back
          </button>
          {step < 2 ? (
            <button
              onClick={() => setStep((prev) => Math.min(2, (prev + 1) as OnboardingStep))}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs text-white"
            >
              Next
            </button>
          ) : (
            <button
              disabled={!canProceed}
              onClick={() => onComplete(interest)}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs text-white disabled:opacity-50"
            >
              Recommend Tier
            </button>
          )}
        </div>
      </div>

      {step === 2 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-slate-900">Recommended: Family Explorer</p>
          <p className="mt-1 text-xs text-slate-600">
            Best match for Grace based on family size, frequency, and conservation interest.
          </p>
        </div>
      )}
    </div>
  );
}

function BottomNav({ tab, onTab }: { tab: Tab; onTab: (tab: Tab) => void }) {
  const items: { id: Tab; icon: typeof Home; label: string }[] = [
    { id: "home", icon: Home, label: "Home" },
    { id: "perks", icon: Gift, label: "Perks" },
    { id: "events", icon: CalendarClock, label: "Events" },
    { id: "profile", icon: UserRound, label: "Profile" },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 bg-white">
      <div className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTab(item.id)}
              className={`flex flex-col items-center py-2 text-[11px] ${
                active ? "text-emerald-700" : "text-slate-500"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Dashboard({
  streakCount,
  interest,
  onEngagementSuccess,
}: {
  streakCount: number;
  interest: string;
  onEngagementSuccess: () => void;
}) {
  const progress = Math.min((streakCount / 10) * 100, 100);
  return (
    <div className="space-y-4 pb-20">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-4 text-white">
        <p className="text-xs">Welcome back, Grace</p>
        <p className="text-lg font-semibold">Living Membership Portal</p>
      </div>

      <div className="overflow-x-auto">
        <div className="flex w-max gap-3">
          {["Lion Cam", "Vet Hospital", "Penguin Cam", "Zebra Foal"].map((story) => (
            <div key={story} className="flex flex-col items-center gap-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-50">
                <Camera size={18} className="text-emerald-600" />
              </div>
              <p className="text-[10px] text-slate-600">{story}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">Digital ID</p>
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] text-emerald-700">
              Family Explorer
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">Grace Chen</p>
              <p className="text-xs text-slate-500">Interests: {interest}</p>
            </div>
            <div className="relative rounded-xl bg-slate-900 p-2">
              <div className="absolute inset-0 animate-pulse rounded-xl bg-emerald-400/20" />
              <QrCode className="relative text-white" size={44} />
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <div className="mb-1 flex items-center gap-1 text-slate-700">
            <Flame size={14} className="text-orange-500" />
            <p className="text-xs font-semibold">Streak Tracker</p>
          </div>
          <p className="text-lg font-bold text-slate-900">{streakCount} Day Streak</p>
          <div className="mt-2 h-2 rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-orange-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <div className="mb-1 flex items-center gap-1 text-slate-700">
            <CalendarClock size={14} className="text-emerald-600" />
            <p className="text-xs font-semibold">Next Visit</p>
          </div>
          <p className="text-sm font-semibold text-slate-900">Apr 6, Member-Only Night</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <div className="mb-1 flex items-center gap-1 text-slate-700">
            <Trophy size={14} className="text-amber-500" />
            <p className="text-xs font-semibold">Recent Unlock</p>
          </div>
          <p className="text-sm font-semibold text-slate-900">Penguin Guardian Badge</p>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-4">
        <p className="mb-2 text-xs font-semibold text-slate-700">Perks Carousel</p>
        <div className="flex gap-2 overflow-x-auto">
          {[
            "20% off at Safari Cafe",
            "15% off Penguin Plushies",
            "2 free guest passes",
          ].map((perk) => (
            <div
              key={perk}
              className="min-w-[180px] rounded-xl bg-emerald-50 p-3 text-xs text-slate-700"
            >
              <Gift size={14} className="mb-1 text-emerald-600" />
              {perk}
            </div>
          ))}
        </div>
      </div>

      <MemberEngagement
        streakCount={streakCount}
        points={620}
        onSuccess={onEngagementSuccess}
      />
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [tab, setTab] = useState<Tab>("home");
  const [interest, setInterest] = useState("Penguins and conservation");
  const [streakCount, setStreakCount] = useState(7);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const handleOnboardingComplete = (selectedInterest: string) => {
    setInterest(selectedInterest);
    setView("portal");
  };

  const handleEngagementSuccess = () => {
    setStreakCount((prev) => prev + 1);
    setShowLevelUp(true);
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-4">
      <div className="mx-auto h-[812px] w-[375px] overflow-hidden rounded-[34px] border border-slate-300 bg-slate-50 shadow-2xl">
        <div className="relative h-full p-4">
          {view === "landing" && (
            <div className="space-y-4">
              <Onboarding onComplete={handleOnboardingComplete} />
              <button
                onClick={() => handleOnboardingComplete(interest)}
                className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
              >
                Join Now
              </button>
            </div>
          )}

          {view === "portal" && (
            <>
              {tab === "home" ? (
                <Dashboard
                  streakCount={streakCount}
                  interest={interest}
                  onEngagementSuccess={handleEngagementSuccess}
                />
              ) : (
                <div className="space-y-3 pb-20">
                  <h2 className="text-base font-semibold text-slate-900 capitalize">{tab}</h2>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                    Continue exploring Metro Zoo member experiences.
                  </div>
                </div>
              )}
              <BottomNav tab={tab} onTab={setTab} />
            </>
          )}

          {view === "video" && (
            <div className="space-y-4 pb-20">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">Live Stream</h2>
                <button
                  onClick={() => setView("portal")}
                  className="rounded-lg border border-slate-200 px-3 py-1 text-xs"
                >
                  Back to Portal
                </button>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <div className="flex h-56 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <div className="text-center">
                    <PlayCircle className="mx-auto mb-2" />
                    <p className="text-sm">Zebra Foal Live Feed</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <AnimatePresence>
            {showLevelUp && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 p-6"
              >
                <motion.div
                  initial={{ scale: 0.85, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="w-full rounded-2xl bg-white p-4 text-center"
                >
                  <Sparkles className="mx-auto mb-2 text-amber-500" />
                  <p className="text-sm font-semibold text-slate-900">
                    Grace, your streak is now 8 days! You have unlocked a 15% discount on Penguin Plushies.
                  </p>
                  <button
                    onClick={() => setShowLevelUp(false)}
                    className="mt-3 rounded-lg bg-emerald-600 px-4 py-2 text-xs text-white"
                  >
                    Awesome
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <AgentBubble view={view} onOpenVideo={() => setView("video")} />
      <div className="mt-4 flex items-center justify-center text-xs text-slate-500">
        <Star size={12} className="mr-1 text-amber-500" />
        Personalized for Grace Chen
      </div>
    </div>
  );
}
