import { createContext, useContext, useCallback, useMemo, useState } from "react";
import { isLoggedIn as checkLoggedIn, login as serviceLogin, logout as serviceLogout } from "@/lib/api/auth";

const AppContext = createContext();

export function AppContextProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(checkLoggedIn);

  const login = useCallback(
    async (username, password) => {
      try {
        await serviceLogin(username, password);
        setLoggedIn(true);
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const logout = useCallback(async () => {
    await serviceLogout();
    setLoggedIn(false);
  }, []);

  const value = useMemo(
    () => ({
      isLoggedIn: loggedIn,
      login,
      logout,
    }),
    [loggedIn, login, logout]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppContextProvider");
  return ctx;
}
