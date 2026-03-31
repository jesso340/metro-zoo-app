import { useState } from "react";
import { motion } from "motion/react";
import { DollarSign, Gift, Calendar, TrendingUp, ChevronRight, Sparkles, Leaf, Award, MapPin, Heart, GraduationCap, Tag } from "lucide-react";
import { userStats, benefits, recentActivities } from "../data/mockData";
import { BenefitCard } from "../components/BenefitCard";
import { StatCard } from "../components/StatCard";
import { BenefitModal } from "../components/BenefitModal";
import { Link } from "react-router";

export function Home() {
  const [selectedBenefit, setSelectedBenefit] = useState<typeof benefits[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  const recommendedBenefits = benefits.filter((b) => !b.used).slice(0, 3);
  const unusedPerks = benefits.filter((b) => !b.used);

  const handleBenefitClick = (benefit: typeof benefits[0]) => {
    setSelectedBenefit(benefit);
    setIsModalOpen(true);
  };

  const handleRedeem = (benefitId: string) => {
    console.log("Redeemed:", benefitId);
  };

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-lg border-2 border-amber-300"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-3xl font-semibold mb-2 text-neutral-900">
              Welcome Grace!
            </h2>
            <p className="text-neutral-600">
              Excited for your first member visit! 🦁
            </p>
          </div>
          <div className="bg-amber-50 px-4 py-2 rounded-lg border border-amber-300">
            <div className="text-sm text-neutral-600">Member Tier</div>
            <div className="text-xl font-semibold text-neutral-900">Family</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <MapPin className="text-green-600 mb-3" size={32} strokeWidth={1.5} />
            <div className="text-[38px] font-bold text-neutral-900 mb-2">1</div>
            <div className="text-sm text-neutral-500">Visits</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Heart className="text-red-400 mb-3" size={32} strokeWidth={1.5} />
            <div className="text-[38px] font-bold text-neutral-900 mb-2">0</div>
            <div className="text-sm text-neutral-500">Volunteer Hours</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <GraduationCap className="text-amber-500 mb-3" size={32} strokeWidth={1.5} />
            <div className="text-[38px] font-bold text-neutral-900 mb-2">0</div>
            <div className="text-sm text-neutral-500">Programs</div>
            <div className="text-sm text-neutral-500">Completed</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Tag className="text-green-600 mb-3" size={32} strokeWidth={1.5} />
            <div className="text-[38px] font-bold text-neutral-900 mb-2">$50</div>
            <div className="text-sm text-neutral-500">Saved</div>
            <div className="text-xs text-neutral-400 mt-1">vs. daily admission</div>
          </div>
        </div>
      </motion.div>

      {/* What to Do Today */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="text-green-600" size={24} />
          <h3 className="text-xl font-semibold text-neutral-900">Plan Your Visit</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative overflow-hidden rounded-xl shadow-sm border border-neutral-200 group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1680221146336-7011c0587a29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b28lMjBtYXAlMjBkaXJlY3Rvcnl8ZW58MXx8fHwxNzc0NDY2MDIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/40 to-transparent" />
            <Link to="/visit" className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
              <div className="text-3xl font-semibold mb-1">📍</div>
              <div className="text-sm opacity-90 mb-1">Interactive Map</div>
              <div className="text-xs opacity-75">Navigate the zoo</div>
            </Link>
          </div>
          
          <div className="relative overflow-hidden rounded-xl shadow-sm border border-neutral-200 group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1646179180949-011d834f316c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b28lMjBhbmltYWxzJTIwZ2F0aGVyaW5nfGVufDF8fHx8MTc3NDQ2NjI4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-amber-900/40 to-transparent" />
            <Link to="/benefits" className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
              <div className="text-3xl font-semibold mb-1">{unusedPerks.length}</div>
              <div className="text-sm opacity-90 mb-1">Available Experiences</div>
              <div className="text-xs opacity-75">Ready to book</div>
            </Link>
          </div>
          
          <div className="relative overflow-hidden rounded-xl shadow-sm border border-neutral-200 group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1773199130201-ec173f030d19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b28lMjBjYWxlbmRhciUyMGV2ZW50fGVufDF8fHx8MTc3NDQ2NjI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/40 to-transparent" />
            <Link to="/visit" className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
              <div className="text-3xl font-semibold mb-1">3</div>
              <div className="text-sm opacity-90 mb-1">Upcoming Events</div>
              <div className="text-xs opacity-75">This week</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Recommended for You */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-neutral-900">Recommended for you</h3>
          <Link
            to="/benefits"
            className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 text-sm font-medium"
          >
            See all
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedBenefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
              onClick={() => handleBenefitClick(benefit)}
            />
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-neutral-900">Recent activity</h3>
          <Link
            to="/progress"
            className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 text-sm font-medium"
          >
            View all
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 divide-y divide-neutral-200">
          {recentActivities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors">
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
                    <TrendingUp size={18} />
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

      {/* Reminder Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
            <Gift size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-neutral-900 mb-1">
              You have {unusedPerks.length} unused perks this month
            </h4>
            <p className="text-sm text-neutral-600 mb-3">
              Don't miss out on the value you've earned. Explore and redeem your benefits today.
            </p>
            <Link
              to="/benefits"
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-orange-600 transition-colors"
            >
              Explore Benefits
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>

      <BenefitModal
        benefit={selectedBenefit}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRedeem={handleRedeem}
      />
    </div>
  );
}