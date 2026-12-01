import { z } from "zod";
import { randomUUID } from "crypto";
import { apiError, apiSuccess } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limiter";
import { EXPERIENCE_OPTIONS, TIME_SLOTS } from "@/data/cafeData";

const ReservationSchema = z
  .object({
    guests: z.string().trim().min(2).max(60),
    experience: z.enum(EXPERIENCE_OPTIONS as [string, ...string[]]),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid reservation date."),
    timeSlot: z.enum(TIME_SLOTS as [string, ...string[]]),
    fullName: z
      .string()
      .trim()
      .min(2, "Please provide your full name.")
      .max(100, "Name must be 100 characters or fewer."),
    email: z.string().trim().email("Please enter a valid contact email.").max(160),
    notes: z
      .string()
      .trim()
      .max(500, "Considerations must be 500 characters or fewer.")
      .optional()
      .default(""),
    sommelierBriefing: z.boolean().optional().default(true),
  })
  .strict();

export async function POST(req: Request): Promise<Response> {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "local-client";
    const rate = checkRateLimit(`reservations:${ip}`, {
      limit: 6,
      windowSeconds: 60,
    });

    if (!rate.success) {
      return apiError(
        "Too many reservation requests. Please wait a moment before trying again.",
        429,
        "RATE_LIMITED",
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    const rawBody: unknown = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return apiError("Malformed JSON request payload.", 400, "INVALID_JSON");
    }

    // Strip privileged fields defensively even with strict schema
    const sanitizedInput = { ...(rawBody as Record<string, unknown>) };
    delete sanitizedInput.role;
    delete sanitizedInput.id;
    delete sanitizedInput.status;

    const validated = ReservationSchema.parse(sanitizedInput);
    const referenceId = `ANC-${randomUUID().slice(0, 6).toUpperCase()}`;

    return apiSuccess(
      {
        referenceId,
        status: "confirmed",
        reservation: {
          guests: validated.guests,
          experience: validated.experience,
          date: validated.date,
          timeSlot: validated.timeSlot,
          fullName: validated.fullName,
          sommelierBriefing: validated.sommelierBriefing,
        },
      },
      201
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError(
        error.issues[0]?.message || "Validation failed.",
        422,
        "VALIDATION_FAILED"
      );
    }
    return apiError("Unable to process reservation right now.", 500, "SERVER_ERROR");
  }
}
