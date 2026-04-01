/**
 * Seed script: migrates hardcoded products & blog posts into Supabase.
 *
 * Usage:
 *   npx tsx scripts/seed-db.ts
 *
 * Requires .env.local with:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */

import { createClient } from "@supabase/supabase-js";
import * as fs from "fs";
import * as path from "path";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment"
  );
  console.error("Run: source .env.local  (or use dotenv)");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// ─── Product data (copied from src/lib/products.ts) ───

const products = [
  {
    name: "Chia Seeds",
    slug: "chia-seeds",
    price: 199,
    weight: "200g",
    serving_size: "15g (1 tbsp)",
    category: "Seeds",
    tagline: "Omega-3 rich superfood for daily wellness",
    description:
      "Sourced directly from trusted farms, our Chia Seeds are packed with Omega-3 fatty acids, fibre, and antioxidants. Add to smoothies, yogurt, or water for an instant nutrition boost.",
    ingredients: "100% Natural Chia Seeds (Salvia hispanica). No additives.",
    benefits: [
      "Rich in Omega-3 fatty acids",
      "High fibre content",
      "Supports weight management",
      "Boosts energy & endurance",
    ],
    nutrition: {
      calories: 69,
      totalFat: 4.4,
      saturatedFat: 0.5,
      carbohydrates: 6,
      fibre: 5.1,
      sugars: 0,
      protein: 2.3,
      sodium: 2,
    },
    imageSrc: "chia-seeds.jpg",
  },
  {
    name: "Khas Khas",
    slug: "khas-khas",
    price: 179,
    weight: "200g",
    serving_size: "10g (1 tsp)",
    category: "Seeds",
    tagline: "Pure poppy seeds — nature's calming superfood",
    description:
      "Hand-cleaned Khas Khas (poppy seeds) from the fertile fields of Neemuch. Rich in minerals and healthy fats, perfect for kheer, curries, and traditional recipes.",
    ingredients:
      "100% Natural Poppy Seeds (Papaver somniferum). Hand-cleaned, no processing.",
    benefits: [
      "Rich in calcium & magnesium",
      "Supports bone health",
      "Natural sleep aid",
      "Aids digestion",
    ],
    nutrition: {
      calories: 53,
      totalFat: 4.2,
      saturatedFat: 0.5,
      carbohydrates: 2.8,
      fibre: 1.9,
      sugars: 0.3,
      protein: 1.8,
      sodium: 3,
    },
    imageSrc: "khas-khas.jpg",
  },
  {
    name: "Ashwagandha Powder",
    slug: "ashwagandha-powder",
    price: 249,
    weight: "200g",
    serving_size: "5g (1 tsp)",
    category: "Herbal",
    tagline: "Ancient Ayurvedic adaptogen for stress & strength",
    description:
      "Pure Ashwagandha root powder, cold-processed to preserve maximum potency. A trusted Ayurvedic adaptogen that reduces stress, boosts immunity, and supports vitality.",
    ingredients:
      "100% Pure Ashwagandha Root Powder (Withania somnifera). Cold-ground, no fillers.",
    benefits: [
      "Reduces stress & anxiety",
      "Boosts immunity",
      "Improves stamina & strength",
      "Supports hormonal balance",
    ],
    nutrition: {
      calories: 15,
      totalFat: 0.1,
      saturatedFat: 0,
      carbohydrates: 2.4,
      fibre: 1.6,
      sugars: 0.5,
      protein: 0.8,
      sodium: 1,
    },
    imageSrc: "ashwagandha-powder.jpg",
  },
  {
    name: "Methi Dana",
    slug: "methi-dana",
    price: 149,
    weight: "200g",
    serving_size: "10g (1 tsp)",
    category: "Seeds",
    tagline: "Fenugreek seeds — a kitchen staple with healing power",
    description:
      "Farm-fresh Methi Dana (fenugreek seeds) carefully sorted and cleaned. A staple in Indian kitchens for centuries, known for blood sugar management and digestive health.",
    ingredients:
      "100% Natural Fenugreek Seeds (Trigonella foenum-graecum). Sorted & cleaned.",
    benefits: [
      "Helps manage blood sugar",
      "Boosts milk production",
      "Aids digestion",
      "Rich in iron & fibre",
    ],
    nutrition: {
      calories: 35,
      totalFat: 0.6,
      saturatedFat: 0.1,
      carbohydrates: 5.8,
      fibre: 2.5,
      sugars: 0,
      protein: 2.3,
      sodium: 7,
    },
    imageSrc: "methi-dana.jpg",
  },
  {
    name: "Tulsi Beej",
    slug: "tulsi-beej",
    price: 169,
    weight: "200g",
    serving_size: "10g (1 tsp)",
    category: "Seeds",
    tagline: "Sacred basil seeds — hydrate, detox, and balance",
    description:
      "Pure Tulsi Beej (holy basil seeds) sourced from organic farms. Soak in water for a hydrating, detoxifying drink. Known to support digestion, blood sugar, and weight management.",
    ingredients:
      "100% Natural Holy Basil Seeds (Ocimum tenuiflorum). Organically grown.",
    benefits: [
      "Good for digestion",
      "Hydrates the body",
      "Helps manage blood sugar",
      "Supports weight loss",
    ],
    nutrition: {
      calories: 14,
      totalFat: 0.3,
      saturatedFat: 0,
      carbohydrates: 2.4,
      fibre: 2.0,
      sugars: 0,
      protein: 1.0,
      sodium: 1,
    },
    imageSrc: "tulsi-beej.jpg",
    infographicSrc: "tulsi-beej-benefits.jpg",
  },
  {
    name: "Alsi",
    slug: "alsi",
    price: 149,
    weight: "200g",
    serving_size: "15g (1 tbsp)",
    category: "Seeds",
    tagline: "Golden flaxseeds — the ultimate Omega-3 seed",
    description:
      "Premium quality Alsi (flaxseeds) rich in Omega-3 fatty acids, lignans, and dietary fibre. Grind into powder or add whole to rotis, smoothies, and salads.",
    ingredients: "100% Natural Flaxseeds (Linum usitatissimum). Whole seeds.",
    benefits: [
      "High in Omega-3",
      "Supports heart health",
      "Rich in dietary fibre",
      "Anti-inflammatory properties",
    ],
    nutrition: {
      calories: 80,
      totalFat: 6.3,
      saturatedFat: 0.6,
      carbohydrates: 4.3,
      fibre: 4.1,
      sugars: 0.2,
      protein: 2.7,
      sodium: 5,
    },
    imageSrc: "alsi.jpg",
  },
  {
    name: "Quinoa",
    slug: "quinoa",
    price: 299,
    weight: "200g",
    serving_size: "45g (1/4 cup dry)",
    category: "Superfoods",
    tagline: "Complete protein grain — the superfood of champions",
    description:
      "Premium white Quinoa, a complete protein source containing all 9 essential amino acids. Gluten-free and nutrient dense — ideal for salads, pulao, and healthy bowls.",
    ingredients: "100% White Quinoa (Chenopodium quinoa). Pre-washed.",
    benefits: [
      "Complete plant protein",
      "Gluten-free",
      "High in fibre & minerals",
      "Low glycemic index",
    ],
    nutrition: {
      calories: 166,
      totalFat: 2.7,
      saturatedFat: 0.3,
      carbohydrates: 29,
      fibre: 2.5,
      sugars: 0.8,
      protein: 6.1,
      sodium: 2,
    },
    imageSrc: "quinoa.jpg",
  },
  {
    name: "Dry Fruits Mix",
    slug: "dry-fruits-mix",
    price: 399,
    weight: "200g",
    serving_size: "30g (handful)",
    category: "Dry Fruits",
    tagline: "Premium mixed nuts — nature's energy-dense snack",
    description:
      "A handpicked blend of almonds, cashews, walnuts, pistachios, and raisins. No added sugar, no preservatives — just pure, nourishing goodness in every handful.",
    ingredients:
      "Almonds, Cashews, Walnuts, Pistachios, Raisins. No added sugar or salt.",
    benefits: [
      "Boosts energy & immunity",
      "Heart & brain health",
      "Rich in healthy fats",
      "Perfect for snacking & cooking",
    ],
    nutrition: {
      calories: 173,
      totalFat: 13.2,
      saturatedFat: 1.8,
      carbohydrates: 10.5,
      fibre: 2.1,
      sugars: 4.8,
      protein: 5.2,
      sodium: 3,
    },
    imageSrc: "dry-fruits-mix.jpg",
    infographicSrc: "dry-fruits-benefits.jpg",
  },
  {
    name: "Mixed Dry Fruits (Jar)",
    slug: "mixed-dry-fruits-jar",
    price: 699,
    weight: "500g",
    serving_size: "30g (handful)",
    category: "Dry Fruits",
    tagline: "Gifting jar of premium mixed dry fruits",
    description:
      "Our premium gifting-size transparent jar packed with almonds, cashews, walnuts, pistachios, and cranberries. Perfect for gifting or for families who want the best in bulk.",
    ingredients:
      "Almonds, Cashews, Walnuts, Pistachios, Cranberries. Premium grade, hand-sorted.",
    benefits: [
      "Premium gift-ready packaging",
      "5 nuts & berries",
      "No preservatives",
      "Fresh & hand-sorted",
    ],
    nutrition: {
      calories: 178,
      totalFat: 13.5,
      saturatedFat: 1.9,
      carbohydrates: 11.2,
      fibre: 2.0,
      sugars: 5.3,
      protein: 5.0,
      sodium: 4,
    },
    imageSrc: "mixed-dry-fruits-jar.jpg",
  },
];

// ─── Blog data (copied from src/lib/blog.ts) ───

const blogPosts = [
  {
    slug: "benefits-of-chia-seeds",
    title: "5 Incredible Benefits of Chia Seeds You Should Know",
    excerpt:
      "Discover why chia seeds are considered one of the world's healthiest superfoods and how to add them to your daily diet.",
    category: "Nutrition",
    date: "2025-12-15",
    read_time: "4 min read",
    image_src: "chia-seeds.jpg",
    content: `Chia seeds have earned their reputation as a superfood powerhouse, and for good reason. These tiny seeds pack an incredible nutritional punch that can transform your daily diet.

## 1. Rich in Omega-3 Fatty Acids

Chia seeds are one of the best plant-based sources of Omega-3 fatty acids, essential for heart health and brain function. Just two tablespoons provide more Omega-3 than a serving of salmon.

## 2. High in Fibre

With nearly 11 grams of fibre per ounce, chia seeds support digestive health and help you feel fuller for longer — making them excellent for weight management.

## 3. Loaded with Antioxidants

The antioxidants in chia seeds fight free radicals, reducing oxidative stress and supporting healthy aging.

## 4. Complete Protein Source

For vegetarians, chia seeds offer a complete protein with all essential amino acids — a rare find in the plant kingdom.

## 5. Easy to Add to Any Meal

Sprinkle on yogurt, blend into smoothies, make chia pudding, or add to rotis and parathas. The possibilities are endless.

---

*At Neemuch Nutribite, our chia seeds are sourced directly from trusted farms and packed without any additives. Pure nutrition, as nature intended.*`,
  },
  {
    slug: "ashwagandha-stress-relief",
    title: "Ashwagandha: The Ancient Herb for Modern Stress",
    excerpt:
      "Learn how this powerful Ayurvedic adaptogen can help you manage stress, boost immunity, and improve overall wellness.",
    category: "Wellness",
    date: "2025-11-28",
    read_time: "5 min read",
    image_src: "ashwagandha-powder.jpg",
    content: `In today's fast-paced world, stress has become a constant companion. But centuries before modern medicine, Ayurveda had an answer: Ashwagandha.

## What is Ashwagandha?

Ashwagandha (Withania somnifera) is an adaptogenic herb that has been used in Ayurvedic medicine for over 3,000 years. The name literally means "smell of horse" — referring to both its unique smell and its ability to give you the strength of a horse.

## How It Helps With Stress

As an adaptogen, Ashwagandha helps your body adapt to stress by regulating cortisol levels. Studies show that regular consumption can reduce cortisol by up to 30%.

## Beyond Stress Relief

- **Immunity**: Boosts white blood cell production
- **Energy**: Improves stamina without the jitters of caffeine
- **Sleep**: Promotes deeper, more restful sleep
- **Hormones**: Supports thyroid and reproductive health

## How to Use It

Mix 1 teaspoon of Ashwagandha powder in warm milk with a pinch of turmeric before bed. This traditional "Ashwagandha doodh" is the best way to experience its benefits.

---

*Our Ashwagandha powder is cold-ground from Neemuch-sourced roots to preserve maximum potency. No fillers, no additives — just pure Ashwagandha.*`,
  },
  {
    slug: "superfoods-indian-kitchen",
    title: "7 Superfoods Already in Your Indian Kitchen",
    excerpt:
      "You don't need exotic imports — these everyday Indian ingredients are nutritional powerhouses hiding in plain sight.",
    category: "Tips",
    date: "2025-11-10",
    read_time: "6 min read",
    image_src: "methi-dana.jpg",
    content: `The term "superfood" often conjures images of expensive, imported ingredients. But the truth is, Indian kitchens have been stocked with superfoods for centuries.

## 1. Methi Dana (Fenugreek Seeds)

A staple in every Indian kitchen, methi dana helps manage blood sugar, aids digestion, and is rich in iron. Soak overnight and consume on an empty stomach for best results.

## 2. Haldi (Turmeric)

The golden spice of India is a powerful anti-inflammatory and antioxidant. Curcumin, its active compound, has been studied extensively for its health benefits.

## 3. Alsi (Flaxseeds)

Rich in Omega-3 and fibre, alsi is incredible for heart health. Add ground flaxseeds to atta for nutritious rotis.

## 4. Khas Khas (Poppy Seeds)

These tiny seeds are calcium and magnesium powerhouses. Used in curries and desserts, they also promote better sleep.

## 5. Tulsi (Holy Basil)

Tulsi beej (basil seeds) soaked in water make a refreshing, detoxifying drink. The leaves boost immunity and reduce stress.

## 6. Dahi (Yogurt)

Probiotics for gut health, protein for muscles, and calcium for bones — dahi is the original superfood.

## 7. Amla (Indian Gooseberry)

One of the richest sources of Vitamin C, amla strengthens immunity and promotes healthy hair and skin.

---

*At Neemuch Nutribite, we bring you the purest forms of these traditional superfoods — sourced from the heart of Madhya Pradesh.*`,
  },
  {
    slug: "dry-fruits-daily-health",
    title: "Why You Should Eat a Handful of Dry Fruits Every Day",
    excerpt:
      "From heart health to brain power, discover the science behind India's favourite snack and how much you really need.",
    category: "Nutrition",
    date: "2025-10-22",
    read_time: "4 min read",
    image_src: "dry-fruits-mix.jpg",
    content: `Our grandmothers were right — a daily handful of dry fruits is one of the best things you can do for your health. Let's look at the science.

## The Perfect Snack

Unlike processed snacks, dry fruits provide sustained energy through healthy fats, protein, and natural sugars. They don't cause blood sugar spikes and keep you satiated for hours.

## Key Benefits

### Heart Health
Almonds and walnuts are rich in unsaturated fats that lower bad cholesterol (LDL) while maintaining good cholesterol (HDL).

### Brain Function
Walnuts (which even look like tiny brains!) are packed with DHA, an Omega-3 fatty acid essential for cognitive function.

### Bone Strength
Cashews and almonds provide calcium, magnesium, and phosphorus — the trio essential for strong bones.

### Energy & Immunity
Raisins and dates provide quick natural energy, while pistachios are loaded with immunity-boosting antioxidants.

## How Much Is Enough?

A handful (about 30g) of mixed dry fruits daily is ideal. Best consumed soaked overnight — this activates enzymes and makes nutrients more bioavailable.

---

*Our Dry Fruits Mix is a carefully curated blend of the finest nuts and dried fruits, hand-sorted and packed in Neemuch with zero additives.*`,
  },
];

// ─── Main seed function ───

async function seed() {
  console.log("Starting seed...\n");

  // 1. Upload product images to Supabase Storage
  console.log("Uploading product images...");
  const imageDir = path.join(process.cwd(), "public", "images", "products");
  const imageUrlMap: Record<string, string> = {};

  for (const product of products) {
    const files = [product.imageSrc];
    if ("infographicSrc" in product && product.infographicSrc) {
      files.push(product.infographicSrc);
    }

    for (const fileName of files) {
      const filePath = path.join(imageDir, fileName);
      if (!fs.existsSync(filePath)) {
        console.warn(`  WARNING: ${filePath} not found, skipping`);
        continue;
      }

      const fileBuffer = fs.readFileSync(filePath);
      const { error } = await supabase.storage
        .from("product-images")
        .upload(fileName, fileBuffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (error) {
        console.error(`  ERROR uploading ${fileName}:`, error.message);
      } else {
        const {
          data: { publicUrl },
        } = supabase.storage
          .from("product-images")
          .getPublicUrl(fileName);
        imageUrlMap[fileName] = publicUrl;
        console.log(`  Uploaded: ${fileName}`);
      }
    }
  }

  // 2. Insert products
  console.log("\nInserting products...");
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const { data: productRow, error: prodErr } = await supabase
      .from("products")
      .insert({
        name: p.name,
        slug: p.slug,
        price: p.price,
        weight: p.weight,
        serving_size: p.serving_size,
        category: p.category,
        tagline: p.tagline,
        description: p.description,
        ingredients: p.ingredients,
        benefits: p.benefits,
        nutrition: p.nutrition,
        is_active: true,
        sort_order: i,
      })
      .select("id")
      .single();

    if (prodErr) {
      console.error(`  ERROR inserting ${p.name}:`, prodErr.message);
      continue;
    }

    console.log(`  Inserted: ${p.name} (${productRow.id})`);

    // Insert primary image
    const primaryUrl = imageUrlMap[p.imageSrc];
    if (primaryUrl) {
      await supabase.from("product_media").insert({
        product_id: productRow.id,
        url: primaryUrl,
        type: "image",
        alt_text: p.name,
        sort_order: 0,
        is_primary: true,
      });
    }

    // Insert infographic if present
    if ("infographicSrc" in p && p.infographicSrc) {
      const infoUrl = imageUrlMap[p.infographicSrc];
      if (infoUrl) {
        await supabase.from("product_media").insert({
          product_id: productRow.id,
          url: infoUrl,
          type: "infographic",
          alt_text: `${p.name} benefits infographic`,
          sort_order: 1,
          is_primary: false,
        });
      }
    }
  }

  // 3. Upload blog images & insert blog posts
  console.log("\nInserting blog posts...");
  for (const post of blogPosts) {
    const blogImageUrl = imageUrlMap[post.image_src] || null;

    // If blog image hasn't been uploaded yet (because it's also a product image, it's already done)
    // Upload to blog-images bucket if not yet available
    let finalImageUrl = blogImageUrl;
    if (!finalImageUrl) {
      const filePath = path.join(imageDir, post.image_src);
      if (fs.existsSync(filePath)) {
        const fileBuffer = fs.readFileSync(filePath);
        const { error } = await supabase.storage
          .from("blog-images")
          .upload(post.image_src, fileBuffer, {
            contentType: "image/jpeg",
            upsert: true,
          });
        if (!error) {
          const {
            data: { publicUrl },
          } = supabase.storage
            .from("blog-images")
            .getPublicUrl(post.image_src);
          finalImageUrl = publicUrl;
        }
      }
    }

    const { error: blogErr } = await supabase.from("blog_posts").insert({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      content: post.content,
      image_url: finalImageUrl,
      read_time: post.read_time,
      is_published: true,
      published_at: new Date(post.date).toISOString(),
    });

    if (blogErr) {
      console.error(`  ERROR inserting blog "${post.title}":`, blogErr.message);
    } else {
      console.log(`  Inserted: ${post.title}`);
    }
  }

  console.log("\nSeed complete!");
}

seed().catch(console.error);
