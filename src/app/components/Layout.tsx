import { Outlet, Link, useLocation } from "react-router";
import { Home, Gift, TrendingUp, BarChart3, Users, Bell, Leaf, MapPin } from "lucide-react";
import { notifications } from "../data/mockData";
import { ZooAssistant } from "./ZooAssistant";
import { useEffect } from "react";

export function Layout() {
  const location = useLocation();
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/benefits", icon: Gift, label: "Benefits" },
    { path: "/visit", icon: MapPin, label: "Visit" },
    { path: "/progress", icon: TrendingUp, label: "Progress" },
    { path: "/community", icon: Users, label: "Community" },
    { path: "/notifications", icon: Bell, label: "Notifications", badge: unreadCount },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-700 via-green-600 to-green-500 rounded-full flex items-center justify-center shadow-md">
                <Leaf className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-green-800">At Metro Zoo</h1>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors relative ${
                      isActive
                        ? "bg-green-50 text-green-700"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.badge && item.badge > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs flex items-center justify-center rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Link to="/notifications" className="relative p-2">
                <Bell size={24} className="text-neutral-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-orange-500 text-white text-xs flex items-center justify-center rounded-full">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 shadow-lg z-50">
        <div className="flex items-center justify-around h-16 mb-[env(safe-area-inset-bottom)]">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full relative ${
                  isActive ? "text-green-700" : "text-neutral-600"
                }`}
              >
                <Icon size={20} />
                <span className="text-xs mt-1">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="absolute top-2 right-1/4 w-4 h-4 bg-orange-500 text-white text-xs flex items-center justify-center rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom padding for mobile navigation */}
      <div className="md:hidden h-[calc(64px+env(safe-area-inset-bottom))]" />
      
      {/* Zoo Assistant */}
      <ZooAssistant />
    </div>
  );
}