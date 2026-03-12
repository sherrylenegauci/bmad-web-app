/**
 * Integration test fixtures with deterministic data.
 * UUIDs are fixed for predictable assertions.
 */

// Pre-computed argon2 hash for "Password1!" (same as seed.ts)
export const TEST_PASSWORD = "Password1!";
export const TEST_PASSWORD_HASH =
  "$argon2id$v=19$m=19456,t=2,p=1$au7MQQeCJ21ywJhPrwuwlw$HPqTZ7e7I7yoieBWPLlZwOtSW32QiN79cvM96u0g4mE";

export const TEST_USER_1 = {
  id: "a0000000-0000-4000-a000-000000000001",
  email: "integration-user1@test.com",
  name: "Integration User 1",
  password_hash: TEST_PASSWORD_HASH,
  role: "customer" as const,
};

export const TEST_USER_2 = {
  id: "a0000000-0000-4000-a000-000000000002",
  email: "integration-user2@test.com",
  name: "Integration User 2",
  password_hash: TEST_PASSWORD_HASH,
  role: "customer" as const,
};

export const TEST_COFFEE = [
  {
    id: "a0000000-0000-4000-a000-100000000001",
    name: "Test Ethiopian Light",
    slug: "test-ethiopian-light",
    origin: "Ethiopia",
    roast_profile: "Light",
    tasting_notes: "Blueberry, jasmine",
    description: "Test light roast from Ethiopia",
    price: 1499,
    stock_level: 25,
    image_url: "https://example.com/coffee1.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-100000000002",
    name: "Test Colombian Medium",
    slug: "test-colombian-medium",
    origin: "Colombia",
    roast_profile: "Medium",
    tasting_notes: "Caramel, walnut",
    description: "Test medium roast from Colombia",
    price: 1299,
    stock_level: 40,
    image_url: "https://example.com/coffee2.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-100000000003",
    name: "Test Out Of Stock",
    slug: "test-out-of-stock",
    origin: "Brazil",
    roast_profile: "Dark",
    tasting_notes: "Chocolate",
    description: "Test product with zero stock",
    price: 1199,
    stock_level: 0,
    image_url: "https://example.com/coffee3.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-100000000004",
    name: "Test Last Item",
    slug: "test-last-item",
    origin: "Kenya",
    roast_profile: "Medium-Light",
    tasting_notes: "Blackcurrant",
    description: "Test product with stock of 1 for concurrency tests",
    price: 1699,
    stock_level: 1,
    image_url: "https://example.com/coffee4.jpg",
  },
];

export const TEST_VINYL = [
  {
    id: "a0000000-0000-4000-a000-200000000001",
    title: "Test Jazz Album",
    slug: "test-jazz-album",
    artist: "Test Artist 1",
    genre: "Jazz",
    description: "Test jazz vinyl",
    price: 2999,
    stock_level: 15,
    image_url: "https://example.com/vinyl1.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-200000000002",
    title: "Test Pop Album",
    slug: "test-pop-album",
    artist: "Test Artist 2",
    genre: "Pop",
    description: "Test pop vinyl",
    price: 2499,
    stock_level: 20,
    image_url: "https://example.com/vinyl2.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-200000000003",
    title: "Test Rock Album",
    slug: "test-rock-album",
    artist: "Test Artist 3",
    genre: "Rock",
    description: "Test rock vinyl",
    price: 2799,
    stock_level: 5,
    image_url: "https://example.com/vinyl3.jpg",
  },
  {
    id: "a0000000-0000-4000-a000-200000000004",
    title: "Test Last Vinyl",
    slug: "test-last-vinyl",
    artist: "Test Artist 4",
    genre: "Electronic",
    description: "Test vinyl with stock of 1",
    price: 3299,
    stock_level: 1,
    image_url: "https://example.com/vinyl4.jpg",
  },
];

export const TEST_MOODS = [
  {
    id: "a0000000-0000-4000-a000-300000000001",
    name: "Test Mood 1",
    slug: "test-mood-1",
    description: "First test mood",
    colour: "#9D6D26",
  },
  {
    id: "a0000000-0000-4000-a000-300000000002",
    name: "Test Mood 2",
    slug: "test-mood-2",
    description: "Second test mood",
    colour: "#C5512B",
  },
];
