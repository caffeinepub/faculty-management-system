import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useActor } from "../hooks/useActor";

/**
 * AuthBridge connects the actor (from ICP) with the auth context.
 * It hydrates user information once the actor is ready.
 */
export default function AuthBridge({ children }) {
  const { actor } = useActor();
  const { sessionToken, currentUser, hydrateUser } = useAuth();

  // When actor becomes available and we have a token but no user, restore session
  useEffect(() => {
    if (actor && sessionToken && !currentUser) {
      hydrateUser(actor, sessionToken);
    }
  }, [actor, sessionToken, currentUser, hydrateUser]);

  return children;
}
