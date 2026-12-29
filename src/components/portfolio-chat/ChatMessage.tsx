import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PortfolioChatMessage } from "@/lib/portfolioChatTypes";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessageProps {
  message: PortfolioChatMessage;
  copied: boolean;
  onCopy: (text: string) => void;
}

export function ChatMessage({ message, copied, onCopy }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={`flex w-full ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`group relative max-w-[90%] rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
          isAssistant
            ? "rounded-bl-md border border-border/70 bg-card text-card-foreground"
            : "rounded-br-md bg-primary text-primary-foreground"
        }`}
      >
        {isAssistant ? (
          <div className="break-words [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/30 [&_blockquote]:pl-3 [&_li]:ml-4 [&_ol]:list-decimal [&_p]:mb-2 [&_p:last-child]:mb-0 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-background/80 [&_pre]:p-3 [&_ul]:list-disc [&_ul]:space-y-1">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              skipHtml
              urlTransform={(url) => {
                const normalized = url.trim().toLowerCase();
                return normalized.startsWith("http://") ||
                  normalized.startsWith("https://") ||
                  normalized.startsWith("mailto:")
                  ? url
                  : "";
              }}
              components={{
                a: ({ href, children, ...props }) => (
                  <a
                    {...props}
                    href={href}
                    target={href?.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href?.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer nofollow"}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap break-words">{message.text}</p>
        )}
        {isAssistant && (
          <div className="mt-2 flex justify-end">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="h-7 px-2 text-xs text-muted-foreground"
              aria-label={copied ? "Response copied" : "Copy assistant response"}
              onClick={() => onCopy(message.text)}
            >
              {copied
                ? <Check className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                : <Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
