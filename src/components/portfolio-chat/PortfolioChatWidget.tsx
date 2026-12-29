import { lazy, Suspense, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const ChatPanel = lazy(() =>
  import("./ChatPanel").then(({ ChatPanel }) => ({ default: ChatPanel }))
);

export function PortfolioChatWidget() {
  const [open, setOpen] = useState(false);
  const [appointmentSubmitting, setAppointmentSubmitting] = useState(false);
  const [showInvite, setShowInvite] = useState(true);
  const appointmentSubmittingRef = useRef(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && appointmentSubmittingRef.current) return;
    if (nextOpen) setShowInvite(false);
    setOpen(nextOpen);
  };

  const handleAppointmentSubmitting = (submitting: boolean) => {
    appointmentSubmittingRef.current = submitting;
    setAppointmentSubmitting(submitting);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      {!open && showInvite && (
        <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2 sm:bottom-[calc(5.75rem+env(safe-area-inset-bottom))] sm:right-5">
          <div className="rounded-full border border-primary/25 bg-card/95 px-3 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md">
            Ask me about Zelalem
          </div>
          <button
            type="button"
            aria-label="Dismiss assistant invitation"
            onClick={() => setShowInvite(false)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
      <DialogPrimitive.Trigger asChild>
        <Button
          type="button"
          size="icon"
          aria-label={open ? "Portfolio assistant open" : "Open portfolio assistant"}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 h-[62px] w-[62px] rounded-full border border-primary/30 bg-gradient-to-br from-cyan-400 via-primary to-purple-500 text-white shadow-[0_10px_35px_rgba(56,189,248,0.38)] transition-all duration-200 hover:-translate-y-1 hover:scale-105 motion-safe:animate-pulse sm:bottom-5 sm:right-5 sm:h-[68px] sm:w-[68px]"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          onEscapeKeyDown={(event) => {
            if (appointmentSubmitting) event.preventDefault();
          }}
          onPointerDownOutside={(event) => {
            if (appointmentSubmitting) event.preventDefault();
          }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden border border-border bg-background text-foreground shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(700px,calc(100dvh-7rem))] sm:w-[min(420px,calc(100vw-3rem))] sm:rounded-2xl"
        >
          <DialogPrimitive.Title className="sr-only">
            Zelalem’s portfolio assistant
          </DialogPrimitive.Title>
          <DialogPrimitive.Description
            className="sr-only"
          >
            Ask questions about portfolio information or request an appointment.
          </DialogPrimitive.Description>
          <Suspense
            fallback={
              <div
                className="flex h-full items-center justify-center text-sm text-muted-foreground"
                role="status"
              >
                Loading portfolio assistant…
              </div>
            }
          >
            <ChatPanel
              onAppointmentSubmittingChange={handleAppointmentSubmitting}
            />
          </Suspense>
          <DialogPrimitive.Close asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close portfolio assistant"
              className="absolute right-2 top-2 z-10 h-9 w-9 rounded-full text-muted-foreground"
              disabled={appointmentSubmitting}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
