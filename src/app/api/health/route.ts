import { apiSuccess } from "@/lib/api-response";

export async function GET(): Promise<Response> {
  return apiSuccess({
    status: "ok",
    service: "noir-cafe-new-cairo",
  });
}
