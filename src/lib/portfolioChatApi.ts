import { postApi } from "@/lib/apiClient";
import type {
  AppointmentSubmission,
  AppointmentSuccessResponse,
  PortfolioChatMessage,
  PortfolioChatSuccessResponse,
} from "@/lib/portfolioChatTypes";

export class PortfolioChatApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "PortfolioChatApiError";
  }
}

export async function sendPortfolioChatMessage(
  messages: readonly PortfolioChatMessage[],
  signal?: AbortSignal,
): Promise<PortfolioChatSuccessResponse> {
  try {
    return await postApi<PortfolioChatSuccessResponse>(
      "/api/chat",
      { messages },
      signal,
    );
  } catch (error) {
    throw new PortfolioChatApiError(
      error instanceof Error ? error.message : "The portfolio assistant is temporarily unavailable.",
    );
  }
}

export function sendAppointmentRequest(
  submission: AppointmentSubmission,
  signal?: AbortSignal,
): Promise<AppointmentSuccessResponse> {
  return postApi<AppointmentSuccessResponse>(
    "/api/appointments",
    submission,
    signal,
  ).catch((error) => {
    throw new PortfolioChatApiError(
      error instanceof Error ? error.message : "The appointment request could not be submitted.",
    );
  });
}
