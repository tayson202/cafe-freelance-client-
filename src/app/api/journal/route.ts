import { z } from "zod";
import { apiError, apiSuccess } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limiter";

const JournalSubscriptionSchema = z
  .object({
    email: z.string().trim().email("Please enter a valid email address.").max(160),
  })
  .strict();

export async function POST(req: Request): Promise<Response> {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "local-client";
    const rate = checkRateLimit(`journal:${ip}`, {
      limit: 8,
      windowSeconds: 60,
    });

    if (!rate.success) {
      return apiError(
        "Too many subscription attempts. Please wait briefly.",
        429,
        "RATE_LIMITED",
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    const rawBody: unknown = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return apiError("Malformed JSON request payload.", 400, "INVALID_JSON");
    }

    const validated = JournalSubscriptionSchema.parse(rawBody);

    return apiSuccess(
      {
        subscribed: true,
        email: validated.email.toLowerCase(),
        edition: "Millésime 2026 Dispatch",
      },
      201
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError(
        error.issues[0]?.message || "Invalid email address.",
        422,
        "VALIDATION_FAILED"
      );
    }
    return apiError("Unable to subscribe right now.", 500, "SERVER_ERROR");
  }
}
