import { API_BASE_URL, postApi } from "@/lib/apiClient";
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

export async function streamPortfolioChatMessage(
  messages: readonly PortfolioChatMessage[],
  onText: (text: string) => void,
  signal?: AbortSignal,
): Promise<PortfolioChatSuccessResponse> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "text/event-stream",
      },
      body: JSON.stringify({ messages }),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new PortfolioChatApiError(
      "Could not connect to the server. Check your connection and try again.",
    );
  }

  if (!response.ok) {
    let message = "The portfolio assistant is temporarily unavailable.";
    try {
      const body: unknown = await response.json();
      if (typeof body === "object" && body !== null && "message" in body &&
        typeof body.message === "string") {
        message = body.message;
      }
    } catch {
      // Keep the generic message for non-JSON upstream or proxy errors.
    }
    throw new PortfolioChatApiError(message, response.status);
  }
  if (!response.body) {
    throw new PortfolioChatApiError("The server could not start a chat response. Please try again.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let reply = "";
  let complete = false;

  const processEvent = (block: string) => {
    let event = "message";
    const dataLines: string[] = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith("event:")) event = line.slice(6).trim();
      if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
    }
    if (dataLines.length === 0) return;
    const data: unknown = JSON.parse(dataLines.join("\n"));
    if (event === "delta" && typeof data === "object" && data !== null &&
      "text" in data && typeof data.text === "string") {
      reply += data.text;
      onText(data.text);
    } else if (event === "error") {
      throw new PortfolioChatApiError(
        typeof data === "object" && data !== null && "message" in data &&
          typeof data.message === "string"
          ? data.message
          : "The portfolio assistant is temporarily unavailable.",
        response.status,
      );
    } else if (event === "done") {
      complete = true;
    }
  };

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let boundary = buffer.search(/\r?\n\r?\n/);
      while (boundary !== -1) {
        const separator = buffer.slice(boundary).match(/^\r?\n\r?\n/)?.[0] ?? "\n\n";
        processEvent(buffer.slice(0, boundary));
        buffer = buffer.slice(boundary + separator.length);
        boundary = buffer.search(/\r?\n\r?\n/);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) processEvent(buffer);
    if (!complete) {
      throw new PortfolioChatApiError(
        "The response was interrupted. Please try sending your message again.",
        response.status,
      );
    }
    return { success: true, reply };
  } catch (error) {
    if (signal?.aborted || error instanceof PortfolioChatApiError) throw error;
    throw new PortfolioChatApiError(
      "The response was interrupted. Please try sending your message again.",
      response.status,
    );
  } finally {
    reader.releaseLock();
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
