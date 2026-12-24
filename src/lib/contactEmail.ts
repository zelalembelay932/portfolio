import { createClient } from "@supabase/supabase-js";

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
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new ContactEmailError("The contact form is not configured yet.");
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await supabase.functions.invoke<{ success: boolean }>(
    "send-contact-email",
    { body: payload },
  );

  if (error) {
    const status = error.context instanceof Response
      ? error.context.status
      : undefined;
    if (status === 429) {
      throw new ContactEmailError(
        "Too many messages were submitted. Please wait before trying again.",
      );
    }
    throw new ContactEmailError(
      "Your message could not be sent. Please try again.",
    );
  }

  if (data?.success !== true) {
    throw new ContactEmailError("Your message could not be sent. Please try again.");
  }
}
