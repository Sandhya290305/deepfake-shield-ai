import type { ReactNode } from "react";
import { NavHeader } from "./NavHeader";

interface LayoutProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {!hideNav && <NavHeader />}
      <main className="flex-1 flex flex-col">{children}</main>
      {!hideNav && (
        <footer className="border-t border-white/10 bg-card/50 py-4 px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-blue hover:underline transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-xs text-muted-foreground font-mono">
              DeepFake Shield AI — Powered by Ensemble Neural Analysis
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
