# Gemini Chatbot Setup

Create a Gemini API key in Google AI Studio and configure it only in the backend.

```text
GEMINI_API_KEY=your-key
GEMINI_MODEL_PRIMARY=gemini-3.5-flash-lite
GEMINI_MODEL_FALLBACK_1=gemini-3.6-flash
GEMINI_MODEL_FALLBACK_2=gemini-3.8-flash
GEMINI_TOTAL_TIMEOUT_MS=10000
GEMINI_PER_MODEL_TIMEOUT_MS=4000
GEMINI_MAX_OUTPUT_TOKENS=350
```

Test the actual API key because model access and quotas vary by project and region. Record the quota and rate-limit behavior shown in Google AI Studio for each model.

The backend tries the primary model, then each fallback for retryable quota, unavailable-model, timeout, and server-error responses. It does not retry invalid credentials or malformed requests indefinitely.

The strict latency configuration is:

- Total fallback deadline: 10 seconds.
- Maximum per-model attempt: 4 seconds.
- Maximum output tokens: 350.

Before the aggregate fix, primary and backup 1 timed out and the 3.5 Flash-Lite backup completed, producing approximately 41.7 seconds of total fallback latency.

Post-fix controlled measurements: 3.5 Flash-Lite succeeded in approximately 2.68 seconds in the successful trial. All-model timeout trials ended at approximately 10.07 seconds and 10.28 seconds.
