/**
 * Automated End-to-End Verification Suite
 * Run while the server is running (`npm run dev` or `npm run start`):
 *   $env:TEST_ADMIN_EMAIL="owner@yourstore.dz"
 *   $env:TEST_ADMIN_PASSWORD="StrongUniquePassword123!"
 *   npm run test:e2e
 */
import assert from "assert/strict";

const BASE = process.env.TEST_BASE_URL || "http://localhost:3000";
const EMAIL = process.env.TEST_ADMIN_EMAIL || "";
const PASSWORD = process.env.TEST_ADMIN_PASSWORD || "";

let cookieHeader = "";

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (cookieHeader) headers["cookie"] = cookieHeader;
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const setCookie = res.headers.get("set-cookie");
  if (setCookie) {
    cookieHeader = setCookie.split(";")[0];
  }
  return res;
}

async function run() {
  console.log(`Running E2E checks against ${BASE} ...`);

  // 1. Public SSR Pages
  for (const route of [
    "/",
    "/shop",
    "/contact",
    "/about",
    "/delivery",
    "/returns",
    "/privacy",
    "/terms",
    "/admin/login",
    "/robots.txt",
    "/sitemap.xml",
  ]) {
    const res = await fetch(`${BASE}${route}`);
    assert.equal(res.status, 200, `Expected 200 on ${route}, got ${res.status}`);
    console.log(`  [PASS] GET ${route} -> 200`);
  }

  // 2. Unauthenticated Admin API must return 401
  const unauthOverview = await fetch(`${BASE}/api/admin/overview`);
  assert.equal(unauthOverview.status, 401, "Admin overview must reject unauthenticated requests");
  const unauthProducts = await fetch(`${BASE}/api/admin/products`);
  assert.equal(unauthProducts.status, 401, "Admin products must reject unauthenticated requests");
  console.log("  [PASS] Unauthenticated /api/admin/* rejected with 401");

  // 3. Locale Switcher
  const locRes = await request("/api/locale", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ locale: "ar" }),
  });
  assert.equal(locRes.status, 200);
  const arHome = await fetch(`${BASE}/`, { headers: { cookie: "dz_locale=ar" } });
  const arHtml = await arHome.text();
  assert.ok(arHtml.includes('dir="rtl"'), "Arabic locale must render dir=rtl");
  console.log("  [PASS] Arabic RTL layout verified");

  // 4. Authenticated CRUD tests (if test admin env vars provided)
  if (!EMAIL || !PASSWORD) {
    console.log("  [SKIP] Set TEST_ADMIN_EMAIL & TEST_ADMIN_PASSWORD to test authenticated Admin CRUD.");
    console.log("All public & security gate tests passed!");
    return;
  }

  const loginRes = await request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  assert.equal(loginRes.status, 200, "Admin login failed");
  console.log("  [PASS] Admin login succeeded");

  // Create test category
  const slug = `test-cat-${Date.now()}`;
  const catRes = await request("/api/admin/categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nameFr: "Catégorie Test",
      nameAr: "فئة اختبار",
      slug,
      isActive: true,
    }),
  });
  assert.equal(catRes.status, 201, "Category creation failed");
  const { category } = await catRes.json();
  console.log("  [PASS] Admin category created");

  // Create test product
  const sku = `TST-${Date.now()}`;
  const prodRes = await request("/api/admin/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sku,
      nameFr: "Veste Test Lin",
      nameAr: "سترة اختبار كتان",
      descFr: "Description complète du produit de test en lin.",
      descAr: "وصف كامل لمنتج الاختبار من الكتان الطبيعي.",
      priceDzd: 4900,
      stock: 8,
      lowStockThreshold: 3,
      categoryId: category.id,
      isActive: true,
      isAvailable: true,
      isFeatured: true,
      isNewArrival: true,
      sizes: [{ label: "M", stock: 4 }, { label: "L", stock: 4 }],
      colors: [{ nameFr: "Beige", nameAr: "بيج", hexCode: "#d4ba96", stock: 8 }],
      images: [],
    }),
  });
  assert.equal(prodRes.status, 201, "Product creation failed");
  const { product } = await prodRes.json();
  console.log("  [PASS] Admin product created");

  // Public catalog search & filter
  const searchRes = await fetch(`${BASE}/api/products?q=${encodeURIComponent(sku)}&size=M`);
  const searchData = await searchRes.json();
  assert.equal(searchData.products.length, 1, "Public search should find newly created product");
  console.log("  [PASS] Public catalog search & filter reflects admin changes immediately");

  // Cleanup test product & category
  assert.equal((await request(`/api/admin/products/${product.id}`, { method: "DELETE" })).status, 200);
  assert.equal((await request(`/api/admin/categories/${category.id}`, { method: "DELETE" })).status, 200);
  console.log("  [PASS] Cleanup (delete product & category) succeeded");

  // Logout & confirm session revoked
  await request("/api/auth/logout", { method: "POST" });
  const postLogout = await request("/api/admin/overview");
  assert.equal(postLogout.status, 401, "Session must be invalid after logout");
  console.log("  [PASS] Logout invalidated session server-side");

  console.log("\nAll automated tests passed!");
}

run().catch((err) => {
  console.error("TEST FAILED:", err);
  process.exit(1);
});
