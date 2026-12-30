import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioChatMessage } from "@/lib/portfolioChatTypes";
import {
  PortfolioChatApiError,
  streamPortfolioChatMessage,
} from "@/lib/portfolioChatApi";

const STORAGE_KEY = "zelalem.portfolio-chat.v1";
const MAX_SAVED_MESSAGES = 20;
const MAX_REQUEST_MESSAGES = 11;
const MAX_MESSAGE_LENGTH = 2_000;
const MAX_REQUEST_CHARACTERS = 8_000;

interface ConversationLoadResult {
  messages: PortfolioChatMessage[];
  warning?: string;
}

function isConversation(value: unknown): value is PortfolioChatMessage[] {
  return Array.isArray(value) &&
    value.length <= MAX_SAVED_MESSAGES &&
    value.length % 2 === 0 &&
    value.every((message, index) =>
      typeof message === "object" &&
      message !== null &&
      "role" in message &&
      "text" in message &&
      message.role === (index % 2 === 0 ? "user" : "assistant") &&
      typeof message.text === "string" &&
      message.text.trim().length > 0 &&
      message.text.length <= MAX_MESSAGE_LENGTH
    );
}

function loadConversation(): ConversationLoadResult {
  if (typeof window === "undefined") return { messages: [] };
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return { messages: [] };
    const parsed: unknown = JSON.parse(saved);
    if (isConversation(parsed)) return { messages: parsed };
    window.sessionStorage.removeItem(STORAGE_KEY);
    return {
      messages: [],
      warning: "Saved chat history was invalid and has been cleared.",
    };
  } catch {
    return {
      messages: [],
      warning: "Chat history could not be restored for this browser session.",
    };
  }
}

function saveConversation(messages: readonly PortfolioChatMessage[]): string | null {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    return null;
  } catch {
    return "Chat history could not be saved. It will be lost when this panel closes.";
  }
}

function clearSavedConversation(): string | null {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
    return null;
  } catch {
    return "Saved history could not be removed from this browser session.";
  }
}

function makeRequestMessages(
  history: readonly PortfolioChatMessage[],
  text: string,
): PortfolioChatMessage[] {
  const selected: PortfolioChatMessage[] = [];
  let totalCharacters = text.length;
  for (let index = history.length - 2; index >= 0; index -= 2) {
    const pair = history.slice(index, index + 2);
    const pairLength = pair.reduce((total, message) => total + message.text.length, 0);
    if (
      selected.length + pair.length + 1 > MAX_REQUEST_MESSAGES ||
      totalCharacters + pairLength > MAX_REQUEST_CHARACTERS
    ) {
      break;
    }
    selected.unshift(...pair);
    totalCharacters += pairLength;
  }
  return [...selected, { role: "user", text }];
}

export function usePortfolioChat() {
  const [initialConversation] = useState(loadConversation);
  const [messages, setMessages] = useState<PortfolioChatMessage[]>(
    initialConversation.messages,
  );
  const [pendingMessage, setPendingMessage] = useState("");
  const [streamingReply, setStreamingReply] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(
    initialConversation.warning ?? null,
  );
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const sendMessage = useCallback(async (value: string) => {
    const text = value.trim();
    if (controllerRef.current) return;
    if (!text) return;
    if (text.length > MAX_MESSAGE_LENGTH) {
      setError(`Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    setPendingMessage(text);
    setError(null);
    setIsLoading(true);

    try {
      const requestMessages = makeRequestMessages(messages, text);
      const response = await streamPortfolioChatMessage(
        requestMessages,
        (textChunk) => {
          if (!controller.signal.aborted) {
            setStreamingReply((current) => current + textChunk);
          }
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      const nextMessages = [
        ...messages,
        { role: "user" as const, text },
        { role: "assistant" as const, text: response.reply },
      ].slice(-MAX_SAVED_MESSAGES);
      setMessages(nextMessages);
      setPendingMessage("");
      setStreamingReply("");
      setStorageWarning(saveConversation(nextMessages));
    } catch (requestError) {
      if (controller.signal.aborted) return;
      setStreamingReply("");
      setError(
        requestError instanceof PortfolioChatApiError
          ? requestError.message
          : "The message could not be sent. Please try again.",
      );
    } finally {
      if (controllerRef.current === controller) controllerRef.current = null;
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, [messages]);

  const clearConversation = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setMessages([]);
    setPendingMessage("");
    setStreamingReply("");
    setIsLoading(false);
    setError(null);
    setStorageWarning(clearSavedConversation());
  }, []);

  const cancelRequest = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setPendingMessage("");
    setStreamingReply("");
    setIsLoading(false);
  }, []);

  return {
    messages,
    pendingMessage,
    streamingReply,
    isLoading,
    error,
    storageWarning,
    sendMessage,
    retryMessage: () => sendMessage(pendingMessage),
    clearConversation,
    cancelRequest,
  };
}
