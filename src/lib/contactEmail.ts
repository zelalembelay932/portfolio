import { postApi } from "@/lib/apiClient";

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export class ContactEmailError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContactEmailError";
  }
}

export async function sendContactEmail(
  payload: ContactEmailPayload,
): Promise<void> {
  try {
    const data = await postApi<{ success: boolean }>("/api/contact", payload);
    if (data?.success !== true) {
      throw new ContactEmailError("Your message could not be sent. Please try again.");
    }
  } catch (error) {
    if (error instanceof ContactEmailError) throw error;
    throw new ContactEmailError(
      error instanceof Error ? error.message : "Your message could not be sent. Please try again.",
    );
  }
}
