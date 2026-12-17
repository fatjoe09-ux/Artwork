import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { supabase } from "../services/supabase";

const ActivityContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function ActivityProvider({ children }) {
  const { user } = useAuth();

  const [conversations, setConversations] = useState([]);
  const [activities, setActivities] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = useCallback(async () => {
    if (!user?.id) {
      setConversations([]);
      setActivities([]);
      setFavorites([]);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    const [conversationResult, activityResult, favoriteResult] =
      await Promise.all([
        supabase
          .from("chat_conversations")
          .select("id, title, updated_at")
          .eq("user_id", user.id)
          .order("updated_at", { ascending: false }),

        supabase
          .from("user_activities")
          .select("id, activity_type, artwork_id, details, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("user_favorites")
          .select("id, artwork_id, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
      ]);

    setConversations(conversationResult.data ?? []);
    setActivities(activityResult.data ?? []);
    setFavorites(favoriteResult.data ?? []);

    const loadError =
      conversationResult.error ||
      activityResult.error ||
      favoriteResult.error;

    if (loadError) setError(loadError.message);

    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  async function recordActivity({
    activityType,
    artworkId = null,
    details = {},
  }) {
    if (!user?.id) {
      return { data: null, error: new Error("You must be signed in.") };
    }

    const { data, error } = await supabase
      .from("user_activities")
      .insert({
        user_id: user.id,
        activity_type: activityType,
        artwork_id: artworkId,
        details,
      })
      .select()
      .single();

    if (!error) {
      setActivities((current) => [data, ...current]);
    }

    return { data, error };
  }

  async function addFavorite(artworkId) {
    if (!user?.id) {
      return { data: null, error: new Error("You must be signed in.") };
    }

    const { data, error } = await supabase
      .from("user_favorites")
      .upsert(
        { user_id: user.id, artwork_id: artworkId },
        { onConflict: "user_id,artwork_id" }
      )
      .select()
      .single();

    if (error) return { data: null, error };

    setFavorites((current) => [
      data,
      ...current.filter((item) => item.artwork_id !== artworkId),
    ]);

    await recordActivity({
      activityType: "favorite_added",
      artworkId,
    });

    return { data, error: null };
  }

  async function removeFavorite(favoriteId) {
    if (!user?.id) {
      return { error: new Error("You must be signed in.") };
    }

    const favorite = favorites.find((item) => item.id === favoriteId);

    if (!favorite) {
      return { error: new Error("Favorite not found.") };
    }

    const { error } = await supabase
      .from("user_favorites")
      .delete()
      .eq("id", favoriteId)
      .eq("user_id", user.id);

    if (error) return { error };

    setFavorites((current) =>
      current.filter((item) => item.id !== favoriteId)
    );

    await recordActivity({
      activityType: "favorite_removed",
      artworkId: favorite.artwork_id,
    });

    return { error: null };
  }

  async function createConversation(title = "New conversation") {
    if (!user?.id) {
      return {
        data: null,
        error: new Error("You must be signed in to chat."),
      };
    }

    const { data, error } = await supabase
      .from("chat_conversations")
      .insert({ user_id: user.id, title })
      .select("id, title, updated_at")
      .single();

    if (!error) {
      setConversations((current) => [data, ...current]);

      await recordActivity({
        activityType: "chat_started",
        details: { conversation_id: data.id },
      });
    }

    return { data, error };
  }

  async function saveMessage({ conversationId, role, content }) {
    if (!user?.id) {
      return { data: null, error: new Error("You must be signed in.") };
    }

    const { data, error } = await supabase
      .from("chat_messages")
      .insert({
        conversation_id: conversationId,
        user_id: user.id,
        role,
        content,
      })
      .select()
      .single();

    if (error) return { data: null, error };

    const { error: updateError } = await supabase
      .from("chat_conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId)
      .eq("user_id", user.id);

    if (role === "user") {
      await recordActivity({
        activityType: "chat_message_sent",
        details: { conversation_id: conversationId },
      });
    }

    await loadHistory();

    return { data, error: updateError };
  }

  // Calls the Express endpoint, which creates/saves the chat messages.
  async function sendChatMessage({
    message,
    conversationId = null,
    artworkId = null,
  }) {
    if (!user?.id) {
      return {
        data: null,
        error: new Error("You must be signed in to chat."),
      };
    }

    if (!message?.trim()) {
      return {
        data: null,
        error: new Error("Enter a message."),
      };
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
      return {
        data: null,
        error:
          sessionError ||
          new Error("Your session has expired. Please sign in again."),
      };
    }

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          message: message.trim(),
          conversationId,
          artworkId,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        return {
          data: null,
          error: new Error(data.error || "The chat request failed."),
        };
      }

      await loadHistory();

      return { data, error: null };
    } catch {
      return {
        data: null,
        error: new Error("Could not connect to the ArtMind server."),
      };
    }
  }

  const getConversationMessages = useCallback(
    async (conversationId) => {
      if (!conversationId || conversationId === "undefined") {
        return {
          data: [],
          error: new Error("Conversation ID is missing from the URL."),
        };
      }

      if (!user?.id) {
        return {
          data: [],
          error: new Error("You must be signed in."),
        };
      }

      return supabase
        .from("chat_messages")
        .select("id, role, content, created_at")
        .eq("conversation_id", conversationId)
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
    },
    [user?.id]
  );

  return (
    <ActivityContext.Provider
      value={{
        conversations,
        activities,
        favorites,
        loading,
        error,
        refreshHistory: loadHistory,
        recordActivity,
        addFavorite,
        removeFavorite,
        createConversation,
        saveMessage,
        sendChatMessage,
        getConversationMessages,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const context = useContext(ActivityContext);

  if (!context) {
    throw new Error("useActivity must be used inside ActivityProvider");
  }

  return context;
}