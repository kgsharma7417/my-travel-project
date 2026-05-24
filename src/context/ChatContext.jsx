import { createContext, useContext, useMemo, useState } from "react";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  // Stub state: real-time message streaming control will be implemented later
  const [isStreaming, setIsStreaming] = useState(false);

  const startStreaming = () => setIsStreaming(true);
  const stopStreaming = () => setIsStreaming(false);

  const value = useMemo(
    () => ({ isStreaming, startStreaming, stopStreaming }),
    [isStreaming],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export const useChat = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within a ChatProvider");
  return ctx;
};
