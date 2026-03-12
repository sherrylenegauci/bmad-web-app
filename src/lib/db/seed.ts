import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { eq } from "drizzle-orm";
import { coffee_products, vinyl_records } from "./schema/products";
import { moods, mood_pairings } from "./schema/moods";
import { users } from "./schema/users";
import { subscriptions } from "./schema/subscriptions";

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  console.log("Seeding database...");

  await db.transaction(async (tx) => {
    // Seed users
    // Password hash for "Password1!" generated with @node-rs/argon2
    const testPasswordHash =
      "$argon2id$v=19$m=19456,t=2,p=1$au7MQQeCJ21ywJhPrwuwlw$HPqTZ7e7I7yoieBWPLlZwOtSW32QiN79cvM96u0g4mE";
    await tx.insert(users).values([
      {
        email: "demo@example.com",
        name: "Demo User",
        password_hash: testPasswordHash,
        role: "customer",
      },
      {
        email: "customer@example.com",
        name: "Test Customer",
        password_hash: testPasswordHash,
        role: "customer",
      },
    ]);

    // Seed coffee products
    const coffeeData = [
      {
        name: "Ethiopian Yirgacheffe",
        slug: "ethiopian-yirgacheffe",
        origin: "Ethiopia",
        roast_profile: "Light",
        tasting_notes: "Blueberry, jasmine, citrus zest",
        description:
          "A bright and floral single-origin from the birthplace of coffee. Delicate jasmine aromatics give way to a juicy blueberry sweetness.",
        price: 1499,
        stock_level: 25,
        image_url:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop",
      },
      {
        name: "Colombian Supremo",
        slug: "colombian-supremo",
        origin: "Colombia",
        roast_profile: "Medium",
        tasting_notes: "Caramel, walnut, red apple",
        description:
          "A classic crowd-pleaser with rich caramel sweetness and a clean, nutty finish. Perfect for your morning ritual.",
        price: 1299,
        stock_level: 40,
        image_url:
          "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=400&fit=crop",
      },
      {
        name: "Sumatra Mandheling",
        slug: "sumatra-mandheling",
        origin: "Indonesia",
        roast_profile: "Dark",
        tasting_notes: "Dark chocolate, cedar, earthy",
        description:
          "Full-bodied and deeply earthy with a velvety mouthfeel. Notes of dark chocolate linger long after each sip.",
        price: 1399,
        stock_level: 18,
        image_url:
          "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=400&fit=crop",
      },
      {
        name: "Kenyan AA",
        slug: "kenyan-aa",
        origin: "Kenya",
        roast_profile: "Medium-Light",
        tasting_notes: "Blackcurrant, grapefruit, brown sugar",
        description:
          "Bold and wine-like with vibrant acidity. A complex cup that rewards slow, thoughtful sipping.",
        price: 1699,
        stock_level: 12,
        image_url:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
      },
      {
        name: "Guatemala Antigua",
        slug: "guatemala-antigua",
        origin: "Guatemala",
        roast_profile: "Medium",
        tasting_notes: "Cocoa, spice, orange peel",
        description:
          "Grown in volcanic soil, this coffee brings a warm spiciness balanced by sweet cocoa and citrus brightness.",
        price: 1349,
        stock_level: 30,
        image_url:
          "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop",
      },
      {
        name: "Brazilian Santos",
        slug: "brazilian-santos",
        origin: "Brazil",
        roast_profile: "Medium-Dark",
        tasting_notes: "Hazelnut, milk chocolate, toasted grain",
        description:
          "Smooth and approachable with low acidity. A comforting cup that pairs beautifully with quiet afternoons.",
        price: 1199,
        stock_level: 50,
        image_url:
          "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&h=400&fit=crop",
      },
      {
        name: "Costa Rica Tarrazu",
        slug: "costa-rica-tarrazu",
        origin: "Costa Rica",
        roast_profile: "Light-Medium",
        tasting_notes: "Honey, peach, vanilla",
        description:
          "Silky smooth with a honeyed sweetness that unfolds gently. Bright peach notes and a delicate vanilla finish.",
        price: 1549,
        stock_level: 0,
        image_url:
          "https://images.unsplash.com/photo-1501747315-124a0eaca060?w=600&h=400&fit=crop",
      },
      {
        name: "Rwanda Bourbon",
        slug: "rwanda-bourbon",
        origin: "Rwanda",
        roast_profile: "Light",
        tasting_notes: "Red grape, floral, tea-like",
        description:
          "Elegant and tea-like with a delicate floral perfume. Red grape sweetness makes this a truly special single-origin.",
        price: 1799,
        stock_level: 8,
        image_url:
          "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&h=400&fit=crop",
      },
    ];
    await tx.insert(coffee_products).values(coffeeData);

    // Seed vinyl records
    const vinylData = [
      {
        title: "Kind of Blue",
        slug: "kind-of-blue",
        artist: "Miles Davis",
        genre: "Jazz",
        description:
          "The definitive jazz album. Cool, modal improvisations that float like smoke in a dimly lit room.",
        price: 2999,
        stock_level: 15,
        image_url:
          "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=600&h=400&fit=crop",
      },
      {
        title: "Thriller",
        slug: "thriller",
        artist: "Michael Jackson",
        genre: "Pop",
        description:
          "The best-selling album of all time. Unstoppable grooves, cinematic production, and pure pop perfection.",
        price: 3499,
        stock_level: 22,
        image_url:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
      },
      {
        title: "Back to Black",
        slug: "back-to-black",
        artist: "Amy Winehouse",
        genre: "Soul",
        description:
          "Timeless soul drenched in heartbreak. Amy's voice cuts through with the kind of honesty that leaves you breathless.",
        price: 2999,
        stock_level: 5,
        image_url:
          "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&h=400&fit=crop",
      },
      {
        title: "Abbey Road",
        slug: "abbey-road",
        artist: "The Beatles",
        genre: "Rock",
        description:
          "The final masterpiece. From the opening riff of Come Together to the medley's triumphant close — pure magic.",
        price: 2799,
        stock_level: 25,
        image_url:
          "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
      },
      {
        title: "21",
        slug: "21",
        artist: "Adele",
        genre: "Pop",
        description:
          "Heartbreak anthems that conquered the world. Adele's voice is a force of nature — raw, powerful, unforgettable.",
        price: 2499,
        stock_level: 30,
        image_url:
          "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=600&h=400&fit=crop",
      },
      {
        title: "Random Access Memories",
        slug: "random-access-memories",
        artist: "Daft Punk",
        genre: "Electronic",
        description:
          "A love letter to analogue music-making. Lush, groovy, and utterly transportive — the robots' masterpiece.",
        price: 3299,
        stock_level: 11,
        image_url:
          "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=600&h=400&fit=crop",
      },
      {
        title: "Rumours",
        slug: "rumours",
        artist: "Fleetwood Mac",
        genre: "Rock",
        description:
          "Heartbreak never sounded so good. Silky harmonies and razor-sharp songwriting from a band on the edge.",
        price: 2699,
        stock_level: 0,
        image_url:
          "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=600&h=400&fit=crop",
      },
      {
        title: "A Love Supreme",
        slug: "a-love-supreme",
        artist: "John Coltrane",
        genre: "Jazz",
        description:
          "A spiritual odyssey in four parts. Coltrane's saxophone speaks directly to something beyond words.",
        price: 3199,
        stock_level: 12,
        image_url:
          "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
      },
    ];
    await tx.insert(vinyl_records).values(vinylData);

    // Seed moods
    const moodValues = [
      {
        name: "Slow Morning",
        slug: "slow-morning",
        description:
          "Ease into the day with gentle warmth. No rush, just the quiet pleasure of flavour and sound.",
        colour: "#9D6D26",
      },
      {
        name: "Creative Focus",
        slug: "creative-focus",
        description:
          "Sharpen the senses and let ideas flow. Bold flavours and inspiring sounds to fuel the creative process.",
        colour: "#C5512B",
      },
      {
        name: "Evening Wind Down",
        slug: "evening-wind-down",
        description:
          "Let the day dissolve. Rich, mellow pairings for when the world slows to a golden hour pace.",
        colour: "#B54D2E",
      },
      {
        name: "Rainy Sunday",
        slug: "rainy-sunday",
        description:
          "Wrap yourself in comfort. Earthy flavours and soulful music for days spent watching rain and dreaming.",
        colour: "#8B7254",
      },
      {
        name: "Weekend Energy",
        slug: "weekend-energy",
        description:
          "Bright, vibrant, alive. Bold coffees and upbeat records for weekends that refuse to sit still.",
        colour: "#BC5838",
      },
    ];
    await tx.insert(moods).values(moodValues);

    // Helper to look up IDs by slug (safe against insertion order)
    async function coffeeId(slug: string) {
      const [row] = await tx
        .select({ id: coffee_products.id })
        .from(coffee_products)
        .where(eq(coffee_products.slug, slug));
      if (!row) {
        throw new Error(`Missing coffee product for slug: ${slug}`);
      }
      return row.id;
    }
    async function vinylId(slug: string) {
      const [row] = await tx
        .select({ id: vinyl_records.id })
        .from(vinyl_records)
        .where(eq(vinyl_records.slug, slug));
      if (!row) {
        throw new Error(`Missing vinyl record for slug: ${slug}`);
      }
      return row.id;
    }
    async function moodId(slug: string) {
      const [row] = await tx
        .select({ id: moods.id })
        .from(moods)
        .where(eq(moods.slug, slug));
      if (!row) {
        throw new Error(`Missing mood for slug: ${slug}`);
      }
      return row.id;
    }

    // Seed mood pairings (using slug lookups instead of array indices)
    await tx.insert(mood_pairings).values([
      {
        mood_id: await moodId("slow-morning"),
        coffee_id: await coffeeId("colombian-supremo"),
        vinyl_id: await vinylId("21"),
        description:
          "The caramel warmth of Colombian Supremo and Adele's soulful power — a slow morning ritual that wraps you in comfort.",
      },
      {
        mood_id: await moodId("slow-morning"),
        coffee_id: await coffeeId("brazilian-santos"),
        vinyl_id: await vinylId("kind-of-blue"),
        description:
          "Smooth, low-acid Brazilian Santos paired with Miles Davis's languid cool. Time stretches. The morning is yours.",
      },
      {
        mood_id: await moodId("creative-focus"),
        coffee_id: await coffeeId("ethiopian-yirgacheffe"),
        vinyl_id: await vinylId("thriller"),
        description:
          "The bright blueberry spark of Yirgacheffe meets Michael Jackson's electrifying grooves. Every sip unlocks a new idea.",
      },
      {
        mood_id: await moodId("creative-focus"),
        coffee_id: await coffeeId("kenyan-aa"),
        vinyl_id: await vinylId("abbey-road"),
        description:
          "Bold Kenyan acidity and The Beatles' inventive genius — a pairing that demands you create something extraordinary.",
      },
      {
        mood_id: await moodId("evening-wind-down"),
        coffee_id: await coffeeId("sumatra-mandheling"),
        vinyl_id: await vinylId("back-to-black"),
        description:
          "Dark, earthy Sumatra and Amy Winehouse's smoky soul. The evening dissolves into velvet.",
      },
      {
        mood_id: await moodId("evening-wind-down"),
        coffee_id: await coffeeId("guatemala-antigua"),
        vinyl_id: await vinylId("random-access-memories"),
        description:
          "Warm spice of Antigua alongside Daft Punk's lush analogue grooves. A twilight pairing that glows and soothes.",
      },
      {
        mood_id: await moodId("rainy-sunday"),
        coffee_id: await coffeeId("sumatra-mandheling"),
        vinyl_id: await vinylId("21"),
        description:
          "Earthy Sumatra depth and Adele's raw heartbreak. The rain on the window becomes the percussion.",
      },
      {
        mood_id: await moodId("rainy-sunday"),
        coffee_id: await coffeeId("brazilian-santos"),
        vinyl_id: await vinylId("a-love-supreme"),
        description:
          "Comforting Brazilian smoothness and Coltrane's spiritual journey. A rainy afternoon becomes a meditation.",
      },
      {
        mood_id: await moodId("weekend-energy"),
        coffee_id: await coffeeId("kenyan-aa"),
        vinyl_id: await vinylId("abbey-road"),
        description:
          "Vibrant Kenyan brightness meets The Beatles' iconic energy. The weekend starts NOW.",
      },
      {
        mood_id: await moodId("weekend-energy"),
        coffee_id: await coffeeId("ethiopian-yirgacheffe"),
        vinyl_id: await vinylId("rumours"),
        description:
          "Floral Ethiopian sparkle and Fleetwood Mac's infectious hooks. Energy, joy, and just a touch of drama.",
      },
      {
        mood_id: await moodId("creative-focus"),
        coffee_id: await coffeeId("costa-rica-tarrazu"),
        vinyl_id: await vinylId("random-access-memories"),
        description:
          "Honeyed Tarrazu sweetness and Daft Punk's shimmering grooves. Creativity flows like warm light through a window.",
      },
      {
        mood_id: await moodId("slow-morning"),
        coffee_id: await coffeeId("rwanda-bourbon"),
        vinyl_id: await vinylId("a-love-supreme"),
        description:
          "Tea-like Rwandan elegance and Coltrane's devotional warmth. A slow morning that touches the transcendent.",
      },
    ]);

    // Seed demo subscription
    const [demoUser] = await tx
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, "demo@example.com"));

    await tx.insert(subscriptions).values({
      user_id: demoUser.id,
      plan: "enthusiast",
      status: "active",
      price: 2499,
      next_delivery_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    });
  });

  console.log("Seeding complete!");
  console.log("  Users: 2");
  console.log("  Coffee products: 8");
  console.log("  Vinyl records: 8");
  console.log("  Moods: 5");
  console.log("  Pairings: 12");
  console.log("  Subscriptions: 1");

  await pool.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
