import { motion } from "motion/react";
import { Award, Trophy, Target, Zap, Calendar, Gift, TrendingUp } from "lucide-react";
import { userStats, recentActivities } from "../data/mockData";
import * as ProgressPrimitive from "@radix-ui/react-progress";

export function Progress() {
  const nextTier = "Platinum";
  const progressToNextTier = 65; // percentage
  const achievements = [
    { id: "1", title: "Zoo Explorer", description: "Visited all 5 habitats", earned: true, icon: Award },
    { id: "2", title: "Animal Ambassador", description: "Attended 10+ events", earned: true, icon: Calendar },
    { id: "3", title: "Conservation Champion", description: "Supported $1,000+ in conservation", earned: true, icon: TrendingUp },
    { id: "4", title: "Wildlife Photographer", description: "Completed photography workshop", earned: false, icon: Zap },
    { id: "5", title: "Education Advocate", description: "Attended 5 keeper talks", earned: false, icon: Trophy },
    { id: "6", title: "Member Extraordinaire", description: "Booked 50 experiences", earned: false, icon: Gift },
  ];

  const milestones = [
    { label: "First zoo visit as member", date: "Jan 20, 2024", completed: true },
    { label: "10 animal encounters", date: "Feb 5, 2024", completed: true },
    { label: "First keeper talk attended", date: "Feb 12, 2024", completed: true },
    { label: "Reached Gold tier", date: "Mar 1, 2024", completed: true },
    { label: "50 experiences booked", date: "In progress", completed: false },
    { label: "Reach Platinum tier", date: "Coming soon", completed: false },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-neutral-900 mb-2">Your Progress</h1>
        <p className="text-neutral-600">Track your membership journey and achievements</p>
      </div>

      {/* Current Tier Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 rounded-2xl p-8 text-white shadow-lg"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="text-yellow-100 mb-1">Current Tier</div>
            <h2 className="text-4xl font-bold mb-2">{userStats.tier}</h2>
            <p className="text-yellow-100">Member since {userStats.memberSince}</p>
          </div>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Trophy size={32} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-yellow-100">Progress to {nextTier}</span>
            <span className="font-semibold">{progressToNextTier}%</span>
          </div>
          <ProgressPrimitive.Root className="h-3 bg-white/20 rounded-full overflow-hidden">
            <ProgressPrimitive.Indicator
              className="h-full bg-white rounded-full transition-transform duration-500"
              style={{ transform: `translateX(-${100 - progressToNextTier}%)` }}
            />
          </ProgressPrimitive.Root>
          <p className="text-xs text-yellow-100">
            Redeem 7 more perks or attend 3 more events to reach {nextTier}
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
              <Gift size={20} />
            </div>
            <div className="text-3xl font-semibold text-neutral-900">{userStats.perksUsedThisMonth}</div>
          </div>
          <div className="text-sm text-neutral-600">Perks This Month</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <div className="text-3xl font-semibold text-neutral-900">{userStats.eventsAttended}</div>
          </div>
          <div className="text-sm text-neutral-600">Events Attended</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <div className="text-3xl font-semibold text-neutral-900">${userStats.totalSavings}</div>
          </div>
          <div className="text-sm text-neutral-600">Total Savings</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
              <Zap size={20} />
            </div>
            <div className="text-3xl font-semibold text-neutral-900">{userStats.streakDays}</div>
          </div>
          <div className="text-sm text-neutral-600">Day Streak</div>
        </motion.div>
      </div>

      {/* Achievements */}
      <section>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`p-5 rounded-xl border-2 ${
                  achievement.earned
                    ? "bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200"
                    : "bg-neutral-50 border-neutral-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      achievement.earned
                        ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
                        : "bg-neutral-300 text-neutral-500"
                    }`}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-semibold mb-1 ${
                        achievement.earned ? "text-neutral-900" : "text-neutral-500"
                      }`}
                    >
                      {achievement.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        achievement.earned ? "text-neutral-600" : "text-neutral-400"
                      }`}
                    >
                      {achievement.description}
                    </p>
                    {achievement.earned && (
                      <div className="mt-2 text-xs font-medium text-indigo-600">✓ Earned</div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Milestones */}
      <section>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Journey Milestones</h2>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="relative">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      milestone.completed
                        ? "bg-indigo-600 border-indigo-600"
                        : "bg-white border-neutral-300"
                    }`}
                  >
                    {milestone.completed && (
                      <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  {index < milestones.length - 1 && (
                    <div
                      className={`absolute left-1/2 top-8 w-0.5 h-8 -translate-x-1/2 ${
                        milestone.completed ? "bg-indigo-600" : "bg-neutral-300"
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <div
                    className={`font-medium ${
                      milestone.completed ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    {milestone.label}
                  </div>
                  <div className="text-sm text-neutral-500">{milestone.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Recent Activity</h2>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 divide-y divide-neutral-200">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === "perk"
                      ? "bg-purple-100 text-purple-600"
                      : activity.type === "event"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {activity.type === "perk" ? (
                    <Gift size={18} />
                  ) : activity.type === "event" ? (
                    <Calendar size={18} />
                  ) : (
                    <Trophy size={18} />
                  )}
                </div>
                <div>
                  <div className="font-medium text-neutral-900">{activity.title}</div>
                  <div className="text-sm text-neutral-500">{activity.date}</div>
                </div>
              </div>
              {activity.value && (
                <div className="text-green-600 font-semibold">+${activity.value}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}