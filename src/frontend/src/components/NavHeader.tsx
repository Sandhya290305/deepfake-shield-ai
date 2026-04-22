import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Bell,
  Camera,
  ChevronDown,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/history", icon: History, label: "History" },
  { href: "/camera", icon: Camera, label: "Live Camera" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export function NavHeader() {
  const location = useLocation();
  const { user, isAuthenticated, signIn, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 group"
          data-ocid="nav.logo_link"
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center glow-blue group-hover:glow-blue transition-smooth">
              <Shield className="w-4 h-4 neon-blue" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-secondary/80 glow-green animate-pulse" />
          </div>
          <div className="hidden sm:block">
            <span className="font-display font-bold text-sm text-foreground tracking-tight">
              DeepFake Shield
            </span>
            <div className="flex items-center gap-1">
              <Zap className="w-2.5 h-2.5 neon-blue" />
              <span className="text-[10px] neon-blue font-mono tracking-widest uppercase">
                AI Guardian
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                data-ocid={`nav.${item.label.toLowerCase().replace(" ", "_")}_link`}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth ${
                  active
                    ? "bg-primary/15 text-primary border border-primary/30 glow-blue"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
            aria-label="Notifications"
            data-ocid="nav.notifications_button"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-secondary glow-green" />
          </button>

          {isAuthenticated && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-muted/50 transition-smooth"
                data-ocid="nav.user_menu_button"
                aria-label="Open user menu"
              >
                <Avatar className="w-7 h-7 border border-primary/30">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                    {user.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-sm font-medium text-foreground max-w-[100px] truncate">
                  {user.name}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${menuOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 glass rounded-xl border border-white/10 shadow-lg py-1.5 z-50"
                    data-ocid="nav.user_menu_dropdown"
                  >
                    <div className="px-3 py-2 border-b border-white/10">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      to="/settings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
                      data-ocid="nav.settings_menu_link"
                    >
                      <Settings className="w-4 h-4" /> Settings
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-smooth"
                      data-ocid="nav.signout_button"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={signIn}
              className="bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30 glow-blue transition-smooth"
              data-ocid="nav.signin_button"
            >
              Sign In
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex items-center gap-1 px-4 pb-2">
        {navItems.map((item) => {
          const active = location.pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth flex-1 ${
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`nav.mobile.${item.label.toLowerCase().replace(" ", "_")}_link`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
