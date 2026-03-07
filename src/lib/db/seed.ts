import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { coffee_products, vinyl_records } from "./schema/products";
import { moods, mood_pairings } from "./schema/moods";
import { users } from "./schema/users";

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  console.log("Seeding database...");

  // Seed users
  const [demoUser] = await db
    .insert(users)
    .values({
      email: "demo@example.com",
      name: "Demo User",
      password_hash: "placeholder_hash",
      role: "customer",
    })
    .returning();

  // Seed coffee products
  const coffees = await db
    .insert(coffee_products)
    .values([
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
      },
    ])
    .returning();

  // Seed vinyl records
  const vinyls = await db
    .insert(vinyl_records)
    .values([
      {
        title: "Kind of Blue",
        slug: "kind-of-blue",
        artist: "Miles Davis",
        genre: "Jazz",
        description:
          "The definitive jazz album. Cool, modal improvisations that float like smoke in a dimly lit room.",
        price: 2999,
        stock_level: 15,
      },
      {
        title: "In Rainbows",
        slug: "in-rainbows",
        artist: "Radiohead",
        genre: "Alternative",
        description:
          "Warmth and melancholy intertwined. Every track feels like watching rain trace patterns on glass.",
        price: 3499,
        stock_level: 10,
      },
      {
        title: "Blonde",
        slug: "blonde",
        artist: "Frank Ocean",
        genre: "R&B",
        description:
          "Intimate and ethereal. A sonic diary that drifts between dream states and sharp emotional clarity.",
        price: 4499,
        stock_level: 5,
      },
      {
        title: "The Rise and Fall of Ziggy Stardust",
        slug: "ziggy-stardust",
        artist: "David Bowie",
        genre: "Rock",
        description:
          "Glam rock at its most theatrical and cosmic. Every needle drop is a journey to another dimension.",
        price: 2799,
        stock_level: 20,
      },
      {
        title: "Blue",
        slug: "blue",
        artist: "Joni Mitchell",
        genre: "Folk",
        description:
          "Raw vulnerability set to acoustic beauty. Each song is a window into the deepest corners of the heart.",
        price: 2499,
        stock_level: 18,
      },
      {
        title: "Vespertine",
        slug: "vespertine",
        artist: "Bjork",
        genre: "Electronic",
        description:
          "A crystalline winter world of music boxes and choir voices. Delicate, strange, and utterly captivating.",
        price: 3299,
        stock_level: 7,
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
      },
    ])
    .returning();

  // Seed moods
  const moodData = await db
    .insert(moods)
    .values([
      {
        name: "Slow Morning",
        slug: "slow-morning",
        description:
          "Ease into the day with gentle warmth. No rush, just the quiet pleasure of flavour and sound.",
        colour: "#E8A849",
      },
      {
        name: "Creative Focus",
        slug: "creative-focus",
        description:
          "Sharpen the senses and let ideas flow. Bold flavours and inspiring sounds to fuel the creative process.",
        colour: "#C75D3A",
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
        colour: "#A68B6B",
      },
      {
        name: "Weekend Energy",
        slug: "weekend-energy",
        description:
          "Bright, vibrant, alive. Bold coffees and upbeat records for weekends that refuse to sit still.",
        colour: "#E07452",
      },
    ])
    .returning();

  // Seed mood pairings
  await db.insert(mood_pairings).values([
    {
      mood_id: moodData[0].id, // Slow Morning
      coffee_id: coffees[1].id, // Colombian Supremo
      vinyl_id: vinyls[4].id, // Blue - Joni Mitchell
      description:
        "The caramel warmth of Colombian Supremo and Joni Mitchell's tender poetry — a slow morning ritual that feeds the soul.",
    },
    {
      mood_id: moodData[0].id, // Slow Morning
      coffee_id: coffees[5].id, // Brazilian Santos
      vinyl_id: vinyls[0].id, // Kind of Blue
      description:
        "Smooth, low-acid Brazilian Santos paired with Miles Davis's languid cool. Time stretches. The morning is yours.",
    },
    {
      mood_id: moodData[1].id, // Creative Focus
      coffee_id: coffees[0].id, // Ethiopian Yirgacheffe
      vinyl_id: vinyls[1].id, // In Rainbows
      description:
        "The bright blueberry spark of Yirgacheffe meets Radiohead's layered textures. Every sip unlocks a new idea.",
    },
    {
      mood_id: moodData[1].id, // Creative Focus
      coffee_id: coffees[3].id, // Kenyan AA
      vinyl_id: vinyls[3].id, // Ziggy Stardust
      description:
        "Bold Kenyan acidity and Bowie's theatrical energy — a pairing that demands you create something extraordinary.",
    },
    {
      mood_id: moodData[2].id, // Evening Wind Down
      coffee_id: coffees[2].id, // Sumatra Mandheling
      vinyl_id: vinyls[2].id, // Blonde
      description:
        "Dark, earthy Sumatra and Frank Ocean's dreamlike intimacy. The evening dissolves into velvet.",
    },
    {
      mood_id: moodData[2].id, // Evening Wind Down
      coffee_id: coffees[4].id, // Guatemala Antigua
      vinyl_id: vinyls[5].id, // Vespertine
      description:
        "Warm spice of Antigua alongside Bjork's crystalline world. A twilight pairing that glitters and soothes.",
    },
    {
      mood_id: moodData[3].id, // Rainy Sunday
      coffee_id: coffees[2].id, // Sumatra Mandheling
      vinyl_id: vinyls[4].id, // Blue
      description:
        "Earthy Sumatra depth and Joni's raw vulnerability. The rain on the window becomes the percussion.",
    },
    {
      mood_id: moodData[3].id, // Rainy Sunday
      coffee_id: coffees[5].id, // Brazilian Santos
      vinyl_id: vinyls[7].id, // A Love Supreme
      description:
        "Comforting Brazilian smoothness and Coltrane's spiritual journey. A rainy afternoon becomes a meditation.",
    },
    {
      mood_id: moodData[4].id, // Weekend Energy
      coffee_id: coffees[3].id, // Kenyan AA
      vinyl_id: vinyls[3].id, // Ziggy Stardust
      description:
        "Vibrant Kenyan brightness meets Bowie's electric showmanship. The weekend starts NOW.",
    },
    {
      mood_id: moodData[4].id, // Weekend Energy
      coffee_id: coffees[0].id, // Ethiopian Yirgacheffe
      vinyl_id: vinyls[6].id, // Rumours
      description:
        "Floral Ethiopian sparkle and Fleetwood Mac's infectious hooks. Energy, joy, and just a touch of drama.",
    },
    {
      mood_id: moodData[1].id, // Creative Focus
      coffee_id: coffees[6].id, // Costa Rica Tarrazu
      vinyl_id: vinyls[5].id, // Vespertine
      description:
        "Honeyed Tarrazu sweetness and Bjork's delicate soundscapes. Creativity flows like warm light through a window.",
    },
    {
      mood_id: moodData[0].id, // Slow Morning
      coffee_id: coffees[7].id, // Rwanda Bourbon
      vinyl_id: vinyls[7].id, // A Love Supreme
      description:
        "Tea-like Rwandan elegance and Coltrane's devotional warmth. A slow morning that touches the transcendent.",
    },
  ]);

  console.log("Seeding complete!");
  console.log(`  Users: 1`);
  console.log(`  Coffee products: ${coffees.length}`);
  console.log(`  Vinyl records: ${vinyls.length}`);
  console.log(`  Moods: ${moodData.length}`);
  console.log(`  Pairings: 12`);

  await pool.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
