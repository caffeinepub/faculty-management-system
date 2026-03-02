import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

// Actor ref for use outside hooks - set by useActor setup
let _actorRef = null;
export function setActorRef(actor) {
  _actorRef = actor;
}
export function getActorRef() {
  return _actorRef;
}

export function AuthProvider({ children }) {
  const [sessionToken, setSessionToken] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  const restoreSession = useCallback(async () => {
    const token = localStorage.getItem("sessionToken");
    if (!token) {
      setIsLoading(false);
      setIsInitialized(true);
      return;
    }
    // We'll restore after actor is ready - defer initialization
    setIsLoading(false);
    setIsInitialized(true);
    setSessionToken(token);
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // After actor is available, restore full user info
  const hydrateUser = useCallback(async (actor, token) => {
    if (!actor || !token) return;
    try {
      const user = await actor.getCurrentUser(token);
      setCurrentUser(user);
    } catch (err) {
      console.error("Session restore failed:", err);
      localStorage.removeItem("sessionToken");
      setSessionToken(null);
    }
  }, []);

  const login = useCallback(async (actor, username, password) => {
    const { Principal } = await import("@icp-sdk/core/principal");
    const callerPrincipal = Principal.anonymous();
    const token = await actor.login(username, password, callerPrincipal);
    const user = await actor.getCurrentUser(token);
    localStorage.setItem("sessionToken", token);
    setSessionToken(token);
    setCurrentUser(user);
    return user;
  }, []);

  const logout = useCallback(
    async (actor) => {
      if (sessionToken && actor) {
        try {
          await actor.logout(sessionToken);
        } catch (err) {
          console.error("Logout error:", err);
        }
      }
      localStorage.removeItem("sessionToken");
      setSessionToken(null);
      setCurrentUser(null);
    },
    [sessionToken],
  );

  const isAuthenticated = !!sessionToken && !!currentUser;
  const role = currentUser?.role ?? null;
  const isAdmin = role === "admin";
  const isPrincipal = role === "principal";
  const isFaculty = role === "faculty";
  const canManageFaculty = isAdmin || isPrincipal;

  return (
    <AuthContext.Provider
      value={{
        sessionToken,
        currentUser,
        isLoading,
        isInitialized,
        isAuthenticated,
        role,
        isAdmin,
        isPrincipal,
        isFaculty,
        canManageFaculty,
        login,
        logout,
        hydrateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
