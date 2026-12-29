export type PortfolioChatRole = "user" | "assistant";

export interface PortfolioChatMessage {
  role: PortfolioChatRole;
  text: string;
}

export interface AppointmentSubmission {
  name: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  timeZone: string;
  meetingDuration: number;
  meetingMethod: "google_meet" | "zoom" | "phone" | "whatsapp";
  meetingPurpose: string;
  details?: string;
  confirmed: true;
  idempotencyKey?: string;
  website?: string;
}

export interface PortfolioChatSuccessResponse {
  success: true;
  reply: string;
}

export interface AppointmentSuccessResponse {
  success: true;
  appointmentId: number;
  status: "pending";
  emailStatus: "sent" | "failed";
  message: string;
}
