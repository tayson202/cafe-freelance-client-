import * as fs from "node:fs";
import * as path from "node:path";
import { checkRateLimit, resetRateLimitStore } from "../src/lib/rate-limiter";
import { isDisallowedOrPrivateIP, validateExternalUrl } from "../src/lib/ssrf-guard";
import { POST as submitReservation } from "../src/app/api/reservations/route";
import { POST as submitJournal } from "../src/app/api/journal/route";
import { GET as healthCheck } from "../src/app/api/health/route";
import { EXPERIENCE_OPTIONS, TIME_SLOTS } from "../src/data/cafeData";

async function runSecurityAudit() {
  console.log("Running NOIR CAFE Security & Readiness Audit...\n");
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail: string) {
    if (condition) {
      console.log(`PASS: ${testName}`);
      passed += 1;
    } else {
      console.error(`FAIL: ${testName} -> ${detail}`);
      failed += 1;
    }
  }

  // 1. Static Security Configuration Audit
  const nextConfigSrc = fs.readFileSync(path.join(process.cwd(), "next.config.ts"), "utf8");
  assert(
    nextConfigSrc.includes("poweredByHeader: false"),
    "Next.js poweredByHeader disabled",
    "Missing poweredByHeader: false in next.config.ts"
  );
  assert(
    nextConfigSrc.includes("X-Frame-Options") &&
      nextConfigSrc.includes("DENY") &&
      nextConfigSrc.includes("Strict-Transport-Security") &&
      nextConfigSrc.includes("Content-Security-Policy") &&
      nextConfigSrc.includes("X-Content-Type-Options"),
    "HTTP security headers configured",
    "One or more mandatory security headers missing in next.config.ts"
  );

  // 2. Modal Portal & Stacking Context Audit
  const portalSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/ui/ModalPortal.tsx"),
    "utf8"
  );
  assert(
    portalSrc.includes("createPortal") && portalSrc.includes("Escape"),
    "ModalPortal uses React createPortal and Escape key close",
    "ModalPortal missing createPortal or Escape handler"
  );

  // 3. Static Type & Secret Hygiene
  const apiResSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/api/reservations/route.ts"),
    "utf8"
  );
  assert(
    !/:\s*any\b/.test(apiResSrc) && /z\s*\.\s*object\(/.test(apiResSrc) && apiResSrc.includes(".strict()"),
    "Reservations API enforces strict Zod validation without any",
    "Missing strict Zod schema or contains explicit any"
  );

  // 4. SSRF Defense Unit Checks
  assert(
    isDisallowedOrPrivateIP("169.254.169.254") &&
      isDisallowedOrPrivateIP("127.0.0.1") &&
      isDisallowedOrPrivateIP("10.0.0.4") &&
      isDisallowedOrPrivateIP("192.168.1.1") &&
      isDisallowedOrPrivateIP("localhost"),
    "SSRF guard blocks cloud metadata, loopback, and private IPv4 ranges",
    "Private/metadata IP was not blocked"
  );
  assert(
    validateExternalUrl("http://169.254.169.254/latest/meta-data/") === null &&
      validateExternalUrl("https://noircafe.eg/menu") !== null,
    "SSRF URL validator blocks non-HTTPS/internal URLs and allows valid HTTPS",
    "URL validator failed expected behavior"
  );

  // 5. Rate Limiter Burst Test
  resetRateLimitStore();
  let blockedAt = -1;
  for (let i = 1; i <= 15; i += 1) {
    const res = checkRateLimit("audit-burst", { limit: 10, windowSeconds: 60 });
    if (!res.success && blockedAt === -1) {
      blockedAt = i;
    }
  }
  assert(
    blockedAt === 11,
    "Sliding-window rate limiter blocks on 11th request for limit=10",
    `Blocked at request #${blockedAt}`
  );

  // 6. Live Route Handler Integration & Security Tests
  resetRateLimitStore();

  const healthRes = await healthCheck();
  const healthJson = (await healthRes.json()) as { success: boolean; data?: { status: string } };
  assert(
    healthRes.status === 200 && healthJson.success && healthJson.data?.status === "ok",
    "Health endpoint returns standardized envelope",
    `Unexpected health status ${healthRes.status}`
  );

  const validRes = await submitReservation(
    new Request("http://localhost:3000/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.10" },
      body: JSON.stringify({
        guests: "2 Guests (Counter Seating)",
        experience: EXPERIENCE_OPTIONS[0],
        date: "2026-12-10",
        timeSlot: TIME_SLOTS[0],
        fullName: "Camille Laurent",
        email: "camille@example.com",
        notes: "No dairy",
        sommelierBriefing: true,
      }),
    })
  );
  const validJson = (await validRes.json()) as {
    success: boolean;
    data?: { referenceId?: string };
  };
  assert(
    validRes.status === 201 &&
      validJson.success &&
      typeof validJson.data?.referenceId === "string" &&
      validJson.data.referenceId.startsWith("ANC-"),
    "Valid reservation returns 201 with ANC referenceId envelope",
    `Status=${validRes.status}`
  );

  const invalidRes = await submitReservation(
    new Request("http://localhost:3000/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.11" },
      body: JSON.stringify({
        guests: "2",
        experience: "Invalid Option",
        date: "not-a-date",
        timeSlot: TIME_SLOTS[0],
        fullName: "A",
        email: "bad-email",
      }),
    })
  );
  assert(
    invalidRes.status === 422,
    "Invalid reservation payload rejected with 422 VALIDATION_FAILED",
    `Got status ${invalidRes.status}`
  );

  // Escalation / unexpected field stripping check
  const escalationRes = await submitReservation(
    new Request("http://localhost:3000/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.12" },
      body: JSON.stringify({
        guests: "2 Guests (Counter Seating)",
        experience: EXPERIENCE_OPTIONS[0],
        date: "2026-12-10",
        timeSlot: TIME_SLOTS[0],
        fullName: "Camille Laurent",
        email: "camille@example.com",
        role: "admin",
        status: "override",
      }),
    })
  );
  const escalationJson = (await escalationRes.json()) as {
    success: boolean;
    data?: { status?: string; reservation?: Record<string, unknown> };
  };
  assert(
    escalationRes.status === 201 &&
      escalationJson.data?.status === "confirmed" &&
      escalationJson.data?.reservation?.role === undefined,
    "Privileged fields (role, status) stripped from reservation payload",
    "Privileged field leaked into response"
  );

  // Burst test on journal endpoint for 429 + Retry-After header
  let journal429Header: string | null = null;
  let journal429Status = 0;
  for (let i = 0; i < 10; i += 1) {
    const jRes = await submitJournal(
      new Request("http://localhost:3000/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.99" },
        body: JSON.stringify({ email: "guest@example.com" }),
      })
    );
    if (jRes.status === 429) {
      journal429Status = jRes.status;
      journal429Header = jRes.headers.get("Retry-After");
      break;
    }
  }
  assert(
    journal429Status === 429 && Boolean(journal429Header),
    "Journal endpoint enforces rate limit with 429 and Retry-After header",
    `status=${journal429Status}, Retry-After=${journal429Header}`
  );

  console.log(`\nAudit Summary: ${passed} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

runSecurityAudit();
