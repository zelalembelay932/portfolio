import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  CalendarClock,
  Send,
  Sparkles,
  Square,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { usePortfolioChat } from "@/hooks/usePortfolioChat";
import type { PortfolioChatMessage } from "@/lib/portfolioChatTypes";
import { AppointmentWorkflow } from "./AppointmentWorkflow";
import { ChatMessage } from "./ChatMessage";

const QUICK_ACTIONS = [
  "What projects has Zelalem built?",
  "What services does he offer?",
  "What skills are listed in his portfolio?",
];

type PanelMode = "chat" | "appointment";

interface ChatPanelProps {
  onAppointmentSubmittingChange: (submitting: boolean) => void;
}

export function ChatPanel({
  onAppointmentSubmittingChange,
}: ChatPanelProps) {
  const chat = usePortfolioChat();
  const [mode, setMode] = useState<PanelMode>("chat");
  const [input, setInput] = useState("");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const visibleMessages: PortfolioChatMessage[] = [
    ...chat.messages,
    ...(chat.pendingMessage
      ? [{ role: "user", text: chat.pendingMessage } as const]
      : []),
    ...(chat.streamingReply
      ? [{ role: "assistant", text: chat.streamingReply } as const]
      : []),
  ];

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [visibleMessages.length, chat.isLoading, chat.streamingReply, chat.error]);

  useEffect(() => {
    if (mode === "chat") textareaRef.current?.focus();
  }, [mode]);

  const submitMessage = (text: string) => {
    if (chat.isLoading || !text.trim()) return;
    setInput("");
    setCopyError(null);
    void chat.sendMessage(text);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submitMessage(input);
    }
  };

  const copyResponse = async (text: string) => {
    setCopyError(null);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
    } catch {
      setCopyError("Could not copy this response in your browser.");
    }
  };

  if (mode === "appointment") {
    return (
      <div className="flex h-full min-h-0 flex-col bg-background text-foreground">
        <div className="flex min-h-16 items-center gap-3 border-b border-border/70 px-4 py-3 pr-14">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <CalendarClock className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Appointment request</p>
            <p className="text-xs text-muted-foreground">Choose a preferred time</p>
          </div>
        </div>
        <AppointmentWorkflow
          onBackToChat={() => setMode("chat")}
          onSubmittingChange={onAppointmentSubmittingChange}
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-background text-foreground">
      <div className="flex min-h-16 items-center gap-3 border-b border-border/70 px-4 py-3 pr-14">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Portfolio assistant</p>
          <p className="text-xs text-muted-foreground">
            Projects, skills, services, and more
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="ml-auto h-9 w-9 shrink-0 text-muted-foreground"
          aria-label="Clear conversation"
          title="Clear conversation"
          disabled={chat.messages.length === 0 && !chat.pendingMessage}
          onClick={chat.clearConversation}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {chat.storageWarning && (
        <p
          className="border-b border-amber-400/20 bg-amber-400/5 px-4 py-2 text-xs text-muted-foreground"
          role="status"
        >
          {chat.storageWarning}
        </p>
      )}

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
      >
        <div
          role="log"
          aria-label="Conversation with the portfolio assistant"
          aria-live="polite"
          aria-relevant="additions text"
          aria-busy={chat.isLoading}
          className="space-y-3"
        >
          {chat.messages.length === 0 && (
            <div className="flex justify-start">
              <p className="max-w-[94%] rounded-2xl rounded-bl-md border border-border/70 bg-card px-3.5 py-3 text-sm leading-relaxed text-card-foreground">
                Hi! I’m Zelalem’s portfolio assistant. Ask me about his
                background, skills, projects, or services.
              </p>
            </div>
          )}
          {visibleMessages.map((message, index) => (
            <ChatMessage
              key={`${message.role}-${index}`}
              message={message}
              copied={message.role === "assistant" && copiedText === message.text}
              onCopy={copyResponse}
            />
          ))}
          {chat.isLoading && !chat.streamingReply && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:100ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:200ms]" />
              </span>
              Zelalem&apos;s assistant is thinking...
            </div>
          )}
        </div>

        {chat.messages.length === 0 && (
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Quick questions"
          >
            {QUICK_ACTIONS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={chat.isLoading}
                onClick={() => submitMessage(prompt)}
                className="rounded-full border border-border/70 bg-card/60 px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {chat.error && (
          <div className="mt-3 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm" role="alert">
            <p>{chat.error}</p>
            {chat.pendingMessage && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                disabled={chat.isLoading}
                onClick={() => void chat.retryMessage()}
              >
                Try again
              </Button>
            )}
          </div>
        )}
        {copyError && (
          <p className="mt-2 text-xs text-destructive" role="status">
            {copyError}
          </p>
        )}
      </div>

      <div className="border-t border-border/70 bg-background/95 p-3 sm:p-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mb-2 w-full justify-start text-xs"
          onClick={() => setMode("appointment")}
        >
          <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
          Request an appointment
        </Button>
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a portfolio question…"
            aria-label="Your message"
            maxLength={2_000}
            rows={2}
            className="max-h-28 min-h-11 resize-none rounded-xl bg-card text-sm"
          />
          <Button
            type={chat.isLoading ? "button" : "submit"}
            size="icon"
            className="h-11 w-11 shrink-0 rounded-xl"
            aria-label="Send message"
            disabled={!chat.isLoading && !input.trim()}
            onClick={chat.isLoading ? chat.cancelRequest : undefined}
          >
            {chat.isLoading
              ? <Square className="h-4 w-4" aria-hidden="true" />
              : <Send className="h-4 w-4" aria-hidden="true" />}
          </Button>
        </form>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Enter to send · Shift+Enter for a new line
        </p>
      </div>
    </div>
  );
}
