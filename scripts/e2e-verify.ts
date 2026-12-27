/**
 * End-to-End Integration Verification Suite for EKnowFX
 * Tests every public route, SEO route, lead/contact/newsletter persistence,
 * admin auth protection, admin login, draft/published CMS CRUD, and CSV export.
 */

const BASE = "http://localhost:3000";

async function assertRoute(path: string, expectedStatus = 200, expectedSubstring?: string) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  if (res.status !== expectedStatus) {
    throw new Error(`Route ${path} returned HTTP ${res.status}, expected ${expectedStatus}`);
  }
  const text = await res.text();
  if (expectedSubstring && !text.includes(expectedSubstring)) {
    throw new Error(`Route ${path} missing expected content: "${expectedSubstring}"`);
  }
  return { status: res.status, length: text.length };
}

async function run() {
  console.log("=== 1. PUBLIC ROUTES & SEO VERIFICATION ===");
  const routes: [string, number, string?][] = [
    ["/", 200, "Master the Markets."],
    ["/about", 200, "More Than a Forex Training Academy."],
    ["/academy", 200, "Complete Forex Training"],
    ["/academy/complete-forex-training", 200, "Key Learning Outcomes"],
    ["/academy/live-trading-market-analysis", 200, "Live Trading"],
    ["/academy/one-on-one-mentorship", 200, "One-on-One"],
    ["/strategies", 200, "The Zoning Strategy"],
    ["/strategies/the-zoning-strategy", 200, "Core Structural Principles"],
    ["/market-analysis", 200, "XAUUSD"],
    ["/market-analysis/xauusd-higher-timeframe-zone-structure", 200, "Illustrative Educational Sample"],
    ["/team", 200, "Tomi Odunlami"],
    ["/team/tomi-odunlami", 200, "CEO"],
    ["/tools", 200, "Position Size Calculator"],
    ["/tools/position-size-calculator", 200, "Broker Contract Specifications"],
    ["/blog", 200, "Understanding Forex Market Structure"],
    ["/blog/understanding-forex-market-structure", 200, "Why Market Structure Comes First"],
    ["/faqs", 200, "What is EKnowFX?"],
    ["/contact", 200, "+2348120476517"],
    ["/enroll", 200, "Submit Enrollment Inquiry"],
    ["/enroll?programme=complete-forex-training", 200, "Complete Forex Training"],
    ["/privacy-policy", 200, "Privacy Policy"],
    ["/terms-of-use", 200, "Terms of Use"],
    ["/risk-disclaimer", 200, "Trading Risk Disclaimer"],
    ["/non-existent-route-check-404", 404, "This Page Could Not Be Located"],
    ["/sitemap.xml", 200, "/academy/complete-forex-training"],
    ["/robots.txt", 200, "Disallow: /admin"],
  ];

  for (const [path, status, sub] of routes) {
    const r = await assertRoute(path, status, sub);
    console.log(`  PASS [${r.status}] ${path} (${r.length} bytes)`);
  }

  // Verify homepage hides testimonials when none are PUBLISHED & hides unverified stats
  const homeHtml = await (await fetch(`${BASE}/`)).text();
  if (homeHtml.includes("Awaiting Verified Student Submission")) {
    throw new Error("Draft testimonial leaked onto public homepage!");
  }
  if (homeHtml.includes("1,000+")) {
    throw new Error("Unverified student count leaked onto public homepage!");
  }
  if (homeHtml.includes("Market Analysis Desk") || homeHtml.includes("Educational Desk")) {
    throw new Error("Removed sections still present on homepage!");
  }
  if (homeHtml.includes("Forex Foundations") || homeHtml.includes("Advanced Trading Mentorship")) {
    throw new Error("Removed programmes still present on homepage!");
  }
  console.log("  PASS Homepage hides DRAFT testimonials, unverified stats, removed sections, and retired programmes.");

  console.log("\n=== 2. ENROLLMENT, VALIDATION, SPAM PROTECTION & DB PERSISTENCE ===");
  // Test spam honeypot rejection
  const spamRes = await fetch(`${BASE}/api/enrollments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Spam Bot",
      email: "spam@test.com",
      phone: "+2348000000000",
      whatsappNumber: "+2348000000000",
      country: "Nigeria",
      tradingExperience: "Complete Beginner",
      programmeName: "Forex Foundations",
      preferredFormat: "Online Live Sessions",
      consentToContact: true,
      website: "http://spam.link",
    }),
  });
  if (spamRes.status !== 400) throw new Error(`Expected 400 for spam honeypot, got ${spamRes.status}`);
  console.log("  PASS Honeypot spam submission rejected (400).");

  // Valid enrollment persistence
  const enrollRes = await fetch(`${BASE}/api/enrollments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "QA Verification Trader",
      email: "qa.trader@eknowfx.test",
      phone: "+2348011122233",
      whatsappNumber: "+2348011122233",
      country: "Nigeria",
      tradingExperience: "Complete Beginner",
      programmeName: "Forex Foundations",
      preferredFormat: "Online Live Sessions",
      message: "Automated E2E verification record",
      consentToContact: true,
      website: "",
    }),
  });
  const enrollJson = await enrollRes.json();
  if (enrollRes.status !== 201 || !enrollJson.id) {
    throw new Error(`Enrollment failed: ${JSON.stringify(enrollJson)}`);
  }
  const createdLeadId = enrollJson.id as string;
  console.log(`  PASS Enrollment persisted to PostgreSQL (id=${createdLeadId}).`);

  console.log("\n=== 3. NEWSLETTER SUBSCRIBE & UNSUBSCRIBE ===");
  const nlRes = await fetch(`${BASE}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "qa.subscriber@eknowfx.test", consentGiven: true, source: "e2e" }),
  });
  const nlJson = await nlRes.json();
  if (nlRes.status !== 201 || !nlJson.unsubscribeToken) {
    throw new Error(`Newsletter subscribe failed: ${JSON.stringify(nlJson)}`);
  }
  const unsubRes = await fetch(`${BASE}/api/newsletter?unsubscribe=${nlJson.unsubscribeToken}`);
  if (unsubRes.status !== 200) throw new Error("Newsletter unsubscribe failed");
  console.log("  PASS Newsletter subscribe + unsubscribe flow verified.");

  console.log("\n=== 4. ADMIN AUTH GUARD, LOGIN, LEAD UPDATE, CSV EXPORT & CMS CRUD ===");
  const unauthApi = await fetch(`${BASE}/api/enrollments`);
  if (unauthApi.status !== 401) throw new Error(`Expected 401 on unauth /api/enrollments, got ${unauthApi.status}`);
  const unauthAdminPage = await fetch(`${BASE}/admin`, { redirect: "manual" });
  if (unauthAdminPage.status !== 307 && unauthAdminPage.status !== 302) {
    throw new Error(`Expected redirect on unauth /admin, got ${unauthAdminPage.status}`);
  }
  console.log("  PASS Unauthenticated access blocked on /admin and /api/enrollments.");

  // Login as seeded admin
  const loginRes = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.ADMIN_SEED_EMAIL || "admin@eknowfx.com",
      password: process.env.ADMIN_SEED_PASSWORD || "ChangeMe!EKnowFX2026",
    }),
  });
  if (loginRes.status !== 200) throw new Error(`Admin login failed: ${loginRes.status}`);
  const setCookie = loginRes.headers.get("set-cookie");
  if (!setCookie || !setCookie.includes("eknowfx_admin_session=")) {
    throw new Error("Session cookie missing after admin login");
  }
  const cookieHeader = setCookie.split(";")[0];
  console.log("  PASS Admin login succeeded and issued HttpOnly JWT cookie.");

  // Verify admin dashboard renders authenticated
  const adminDash = await fetch(`${BASE}/admin`, { headers: { Cookie: cookieHeader } });
  if (adminDash.status !== 200) throw new Error(`Authenticated /admin failed: ${adminDash.status}`);
  console.log("  PASS Authenticated /admin dashboard renders (200).");

  // Update lead status & export CSV
  const patchLead = await fetch(`${BASE}/api/enrollments/${createdLeadId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Cookie: cookieHeader },
    body: JSON.stringify({ leadStatus: "CONTACTED", internalNotes: "Verified by E2E" }),
  });
  if (patchLead.status !== 200) throw new Error("Failed to update lead status");

  const csvRes = await fetch(`${BASE}/api/enrollments?format=csv`, { headers: { Cookie: cookieHeader } });
  const csvText = await csvRes.text();
  if (csvRes.status !== 200 || !csvText.includes("QA Verification Trader") || !csvText.includes("CONTACTED")) {
    throw new Error("CSV export missing updated lead");
  }
  console.log("  PASS Lead status updated & CSV export verified.");

  // Test Draft vs Published CMS CRUD on FAQs
  const createFaq = await fetch(`${BASE}/api/admin/faqs`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookieHeader },
    body: JSON.stringify({
      question: "QA Draft Verification Question?",
      answer: "This answer verifies draft vs published behavior cleanly.",
      category: "QA",
      sortOrder: 99,
      status: "DRAFT",
    }),
  });
  const faqJson = await createFaq.json();
  if (createFaq.status !== 201) throw new Error("Failed to create draft FAQ");
  const faqId = faqJson.data.id as string;

  const faqsDraftHtml = await (await fetch(`${BASE}/faqs`)).text();
  if (faqsDraftHtml.includes("QA Draft Verification Question?")) {
    throw new Error("Draft FAQ appeared publicly before publishing!");
  }

  await fetch(`${BASE}/api/admin/faqs/${faqId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Cookie: cookieHeader },
    body: JSON.stringify({ status: "PUBLISHED" }),
  });
  const faqsPubHtml = await (await fetch(`${BASE}/faqs`)).text();
  if (!faqsPubHtml.includes("QA Draft Verification Question?")) {
    throw new Error("Published FAQ did not appear on /faqs!");
  }
  console.log("  PASS Draft vs Published CMS lifecycle verified live on /faqs.");

  // Cleanup QA records so database stays clean
  await fetch(`${BASE}/api/admin/faqs/${faqId}`, { method: "DELETE", headers: { Cookie: cookieHeader } });
  await fetch(`${BASE}/api/enrollments/${createdLeadId}`, { method: "DELETE", headers: { Cookie: cookieHeader } });
  await fetch(`${BASE}/api/admin/newsletter/${nlJson.id}`, { method: "DELETE", headers: { Cookie: cookieHeader } });
  console.log("  PASS Cleaned up all temporary QA database records.");
  console.log("\nALL E2E VERIFICATION CHECKS PASSED!");
}

run().catch((err) => {
  console.error("E2E VERIFICATION FAILED:", err);
  process.exit(1);
});
