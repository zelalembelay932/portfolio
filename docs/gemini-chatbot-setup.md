# Gemini Chatbot Setup

Create a Gemini API key in Google AI Studio and configure it only in the backend. Model IDs below are listed in Google's current [Gemini models documentation](https://ai.google.dev/gemini-api/docs/models); they support GenerateContent, and Gemini Hydrogen and 3.8 Flash support LOW and MEDIUM thinking levels.

```text
GEMINI_API_KEY=your-key
GEMINI_MODEL_PRIMARY=gemini-4-hydrogen
GEMINI_MODEL_FALLBACK_1=gemini-3.8-flash
GEMINI_MODEL_FALLBACK_2=gemini-3.5-flash-lite
GEMINI_TOTAL_TIMEOUT_MS=10000
GEMINI_PER_MODEL_TIMEOUT_MS=4000
GEMINI_MAX_OUTPUT_TOKENS=250
GEMINI_THINKING_LEVEL=LOW
```

`GEMINI_THINKING_LEVEL` accepts `LOW` (faster) or `MEDIUM` (more reasoning). Do not set it to `MINIMAL`; Gemini 4 Hydrogen does not support that level.
The request intentionally omits deprecated sampling controls such as `temperature`, which the current Gemini 3.5+ and Gemini 4 model guidance recommends removing.

Model availability, quota, and API-key access are project- and region-dependent. Before production use, make a small GenerateContent request with the actual Hostinger key to each configured model. The backend falls back on model-specific access or availability errors, model-specific quota exhaustion, transient HTTP 408/500/503/504 responses, and network failures. Invalid keys, project-wide restrictions, and ambiguous quota errors stop immediately. If Google sends `Retry-After`, the backend honors it only when another bounded attempt fits inside the total deadline.

The backend supports:

- `POST /api/chat`: existing JSON response contract for compatibility.
- `POST /api/chat/stream`: Server-Sent Events using Google's `streamGenerateContent` API. Text is sent as `delta` events; an `error` or `done` event closes the stream. Fallback is allowed only before the first text chunk. Client disconnects cancel the upstream request.

The default aggregate deadline is 10 seconds, with a 4-second per-model limit and at most three configured model attempts. Set the timeouts to positive millisecond values. Logs include the model, attempt, HTTP status, failure category, elapsed durations, and usage counts when Google supplies them. They never include prompt text, request headers, or API keys.

The system instruction remains portfolio-only and the context is selected from verified portfolio facts. Conversation history is capped at six messages and generated output is capped at 250 tokens by default.
