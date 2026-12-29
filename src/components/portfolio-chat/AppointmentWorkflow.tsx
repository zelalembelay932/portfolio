import { useRef, useState, type FormEvent, type ChangeEvent } from "react";
import { CalendarClock, CheckCircle2, ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AppointmentSubmission } from "@/lib/portfolioChatTypes";
import {
  PortfolioChatApiError,
  sendAppointmentRequest,
} from "@/lib/portfolioChatApi";

interface AppointmentWorkflowProps {
  onBackToChat: () => void;
  onSubmittingChange: (submitting: boolean) => void;
}

type WorkflowStep = "details" | "review" | "success";

interface AppointmentFormState {
  name: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  timeZone: string;
  meetingDuration: number;
  meetingMethod: "google_meet" | "zoom" | "phone" | "whatsapp";
  meetingPurpose: string;
  details: string;
}

function getLocalToday(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
}

function getTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function AppointmentWorkflow({
  onBackToChat,
  onSubmittingChange,
}: AppointmentWorkflowProps) {
  const [form, setForm] = useState<AppointmentFormState>(() => ({
    name: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    timeZone: getTimeZone(),
    meetingDuration: 30,
    meetingMethod: "google_meet",
    meetingPurpose: "",
    details: "",
  }));
  const [step, setStep] = useState<WorkflowStep>("details");
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [successEmailStatus, setSuccessEmailStatus] = useState<"sent" | "failed">("sent");
  const idempotencyKeyRef = useRef("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const value = event.target.name === "meetingDuration"
      ? Number(event.target.value)
      : event.target.value;
    setForm((current) => ({ ...current, [event.target.name]: value }));
    setError(null);
  };

  const handleReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmed(false);
    setError(null);
    setStep("review");
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = crypto.randomUUID().replace(/-/g, "");
    }
  };

  const handleConfirm = async () => {
    if (!confirmed || isSubmitting) return;
    setIsSubmitting(true);
    onSubmittingChange(true);
    setError(null);

    const submission: AppointmentSubmission = {
      name: form.name,
      email: form.email,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
      timeZone: form.timeZone,
      meetingDuration: form.meetingDuration,
      meetingMethod: form.meetingMethod,
      meetingPurpose: form.meetingPurpose,
      ...(form.details.trim() ? { details: form.details.trim() } : {}),
      confirmed: true,
      idempotencyKey: idempotencyKeyRef.current,
      website: "",
    };

    try {
      const response = await sendAppointmentRequest(submission);
      setSuccessMessage(response.message);
      setSuccessEmailStatus(response.emailStatus);
      setStep("success");
    } catch (requestError) {
      setError(
        requestError instanceof PortfolioChatApiError
          ? requestError.message
          : "The appointment request could not be submitted. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
      onSubmittingChange(false);
    }
  };

  if (step === "success") {
    return (
      <section
        aria-labelledby="appointment-success-title"
        className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto p-6 text-center"
        role="status"
      >
        <CheckCircle2
          className={`h-12 w-12 ${successEmailStatus === "sent" ? "text-emerald-400" : "text-amber-400"}`}
          aria-hidden="true"
        />
        <h3 id="appointment-success-title" className="text-lg font-semibold">
          {successEmailStatus === "sent" ? "Request submitted" : "Request saved"}
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          {successMessage}
        </p>
        <Button type="button" className="mt-2" onClick={onBackToChat}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Back to assistant
        </Button>
      </section>
    );
  }

  if (step === "review") {
    return (
      <section
        aria-labelledby="appointment-review-title"
        className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5"
      >
        <div className="mb-4 flex items-center gap-2 text-primary">
          <CalendarClock className="h-5 w-5" aria-hidden="true" />
          <h3 id="appointment-review-title" className="font-semibold text-foreground">
            Review your request
          </h3>
        </div>
        <dl className="space-y-3 rounded-xl border border-border/70 bg-card/60 p-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Name</dt>
            <dd className="break-words font-medium">{form.name}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Email</dt>
            <dd className="break-words font-medium">{form.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Preferred date</dt>
            <dd className="font-medium">{form.preferredDate}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Preferred time</dt>
            <dd className="font-medium">
              {form.preferredTime} ({form.timeZone})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Duration</dt>
            <dd className="font-medium">{form.meetingDuration} minutes</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Meeting method</dt>
            <dd className="font-medium">
              {form.meetingMethod === "google_meet" ? "Google Meet" :
                form.meetingMethod === "zoom" ? "Zoom" :
                form.meetingMethod === "phone" ? "Phone call" : "WhatsApp"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Purpose</dt>
            <dd className="font-medium">{form.meetingPurpose}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Details</dt>
            <dd className="whitespace-pre-wrap break-words font-medium">
              {form.details.trim() || "No additional details"}
            </dd>
          </div>
        </dl>

        <p className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-relaxed text-muted-foreground">
          This sends an appointment request only. It does not book or confirm a
          meeting; Zelalem will follow up about availability.
        </p>

        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => {
              setConfirmed(event.target.checked);
              setError(null);
            }}
            className="mt-1 h-4 w-4 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          <span>
            I reviewed these details and confirm that I want to send this
            appointment request.
          </span>
        </label>

        {error && (
          <p className="mt-3 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <div className="mt-5 flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            disabled={isSubmitting}
            onClick={() => {
              setStep("details");
              setConfirmed(false);
              setError(null);
            }}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Edit details
          </Button>
          <Button
            type="button"
            className="flex-1"
            disabled={!confirmed || isSubmitting}
            onClick={handleConfirm}
          >
            {isSubmitting
              ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              : <ChevronRight className="h-4 w-4" aria-hidden="true" />}
            {isSubmitting ? "Sending your appointment request…" : "Confirm and send"}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleReview}
      className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5"
    >
      <div className="mb-4">
        <h3 className="font-semibold">Request an appointment</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Share a preferred time. This is a request, not a confirmed booking.
        </p>
      </div>

      <div className="space-y-3.5">
        <div>
          <label htmlFor="appointment-name" className="mb-1.5 block text-xs font-medium">
            Name
          </label>
          <Input
            id="appointment-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="appointment-email" className="mb-1.5 block text-xs font-medium">
            Email
          </label>
          <Input
            id="appointment-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="appointment-date" className="mb-1.5 block text-xs font-medium">
              Preferred date
            </label>
            <Input
              id="appointment-date"
              name="preferredDate"
              type="date"
              min={getLocalToday()}
              required
              value={form.preferredDate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="appointment-time" className="mb-1.5 block text-xs font-medium">
              Preferred time
            </label>
            <Input
              id="appointment-time"
              name="preferredTime"
              type="time"
              required
              value={form.preferredTime}
              onChange={handleChange}
            />
          </div>
        </div>
        <div>
          <label htmlFor="appointment-timezone" className="mb-1.5 block text-xs font-medium">
            Time zone
          </label>
          <Input
            id="appointment-timezone"
            name="timeZone"
            autoComplete="off"
            maxLength={64}
            required
            aria-describedby="appointment-timezone-help"
            value={form.timeZone}
            onChange={handleChange}
          />
          <p
            id="appointment-timezone-help"
            className="mt-1 text-[11px] text-muted-foreground"
          >
            Use an IANA zone such as Africa/Addis_Ababa.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="appointment-duration" className="mb-1.5 block text-xs font-medium">
              Duration
            </label>
            <select
              id="appointment-duration"
              name="meetingDuration"
              required
              value={form.meetingDuration}
              onChange={handleChange}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>60 minutes</option>
              <option value={90}>90 minutes</option>
            </select>
          </div>
          <div>
            <label htmlFor="appointment-method" className="mb-1.5 block text-xs font-medium">
              Meeting method
            </label>
            <select
              id="appointment-method"
              name="meetingMethod"
              required
              value={form.meetingMethod}
              onChange={handleChange}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="google_meet">Google Meet</option>
              <option value="zoom">Zoom</option>
              <option value="phone">Phone call</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="appointment-purpose" className="mb-1.5 block text-xs font-medium">
            Meeting purpose
          </label>
          <Input
            id="appointment-purpose"
            name="meetingPurpose"
            maxLength={120}
            required
            value={form.meetingPurpose}
            onChange={handleChange}
            placeholder="Project discussion"
          />
        </div>
        <div>
          <label htmlFor="appointment-details" className="mb-1.5 block text-xs font-medium">
            What would you like to discuss? (optional)
          </label>
          <Textarea
            id="appointment-details"
            name="details"
            maxLength={1_000}
            rows={3}
            value={form.details}
            onChange={handleChange}
            className="min-h-20 resize-y"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="appointment-website">Leave this field empty</label>
        <input id="appointment-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
      <div className="mt-5 flex gap-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onBackToChat}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Back to chat
        </Button>
        <Button type="submit" className="flex-1">
          Review request
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
