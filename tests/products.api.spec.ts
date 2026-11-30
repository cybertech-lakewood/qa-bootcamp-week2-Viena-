
import { test, expect } from "@playwright/test";

const API_BASE =
  process.env.TOOLSHOP_API_URL ??
  "https://api.practicesoftwaretesting.com";

test("GET products returns valid product data and pagination", async ({ request }) => {
  const response = await request.get(`${API_BASE}/products`);

  // Verify successful response and response format
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const body = await response.json();

  // Verify response structure
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  // Verify product data
  for (const product of body.data) {
    expect(product.id).toBeTruthy();
    expect(typeof product.name).toBe("string");
    expect(product.name.trim().length).toBeGreaterThan(0);
    expect(typeof product.price).toBe("number");
    expect(Number.isFinite(product.price)).toBe(true);
    expect(product.price).toBeGreaterThanOrEqual(0);
  }

  // Verify pagination metadata
  expect(body.current_page).toBeGreaterThan(0);
  expect(body.last_page).toBeGreaterThan(0);
  expect(body.total).toBeGreaterThanOrEqual(body.data.length);
  expect(body.per_page).toBeGreaterThan(0);
});
