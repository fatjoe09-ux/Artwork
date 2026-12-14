import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { supabase } from "../services/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(authUser) {
    if (!authUser) {
      setProfile(null);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email")
      .eq("id", authUser.id)
      .maybeSingle();

    if (error) {
      console.error("Profile loading failed:", error.message);
      setProfile(null);
      return;
    }

    setProfile(data);
  }

  async function signUp({ fullName, email, password }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    return { data, error };
  }

  async function signIn({ email, password }) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { data, error };
  }


  async function sendPasswordReset(email) {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
}

async function updatePassword(password) {
  return supabase.auth.updateUser({ password });
}

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  }

  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Session loading failed:", error.message);
      }

      const currentUser = data.session?.user ?? null;

      if (active) {
        setUser(currentUser);
        await loadProfile(currentUser);
        setLoading(false);
      }
    }

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;

      // Defer profile loading until the auth callback has returned.
      Promise.resolve().then(async () => {
        if (!active) return;

        setUser(nextUser);
        await loadProfile(nextUser);

        if (active) setLoading(false);
      });
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
<AuthContext.Provider
  value={{
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    sendPasswordReset,
    updatePassword,
  }}
>
  {children}
</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}