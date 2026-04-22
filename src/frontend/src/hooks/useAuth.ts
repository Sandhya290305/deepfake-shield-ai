import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect } from "react";
import { useAppStore } from "../store";
import type { AppUser } from "../types";

export function useAuth() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { user, setUser } = useAppStore();

  useEffect(() => {
    if (identity && loginStatus === "success") {
      const principal = identity.getPrincipal().toString();
      const appUser: AppUser = {
        id: principal,
        name: `Agent ${principal.slice(0, 6).toUpperCase()}`,
        email: `${principal.slice(0, 8)}@deepfakeshield.ai`,
        isAuthenticated: true,
      };
      setUser(appUser);
    } else if (loginStatus === "initializing" || loginStatus === "loginError") {
      setUser(null);
    }
  }, [identity, loginStatus, setUser]);

  const isAuthenticated = !!identity && loginStatus === "success";

  async function signIn() {
    try {
      await login();
    } catch {
      // login cancelled or failed
    }
  }

  function signOut() {
    clear();
    setUser(null);
  }

  return {
    user,
    isAuthenticated,
    loginStatus,
    signIn,
    signOut,
  };
}
