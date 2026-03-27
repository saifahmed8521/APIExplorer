import mongoose from "mongoose";
import dotenv from "dotenv";
import Api from "../models/api.model";
import { apiData } from "../data/data";

dotenv.config({ path: ".env.local" });

async function seed() {
  try {
    // Validate env
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in .env.local");
    }

    // Connect DB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear old data
    await Api.deleteMany({});
    console.log("🧹 Old data cleared");

    // Format data safely
    const formatted = apiData.map((api: any) => ({
      name: api.name,
      description: api.description,
      category: api.category ?? "General",

      auth: api.auth ?? "No",
      https: api.https ?? true,
      cors: api.cors ?? "Unknown",

      link: api.link,

      baseUrl: api.baseUrl ?? "",
      exampleEndpoint: api.exampleEndpoint ?? "",
      method: api.method ?? "GET",

      isTestable: api.isTestable ?? false,

      tags: Array.isArray(api.tags) ? api.tags : [],

      createdAt: new Date(),
    }));

    // Insert data
    const inserted = await Api.insertMany(formatted);

    console.log(`🚀 Inserted ${inserted.length} APIs`);

    // Add this after insertMany in seed.ts
    await Api.collection.createIndex({ name: "text", description: "text", tags: "text" });
    await Api.collection.createIndex({ category: 1 });
    console.log("📇 Indexes created");

    // Close connection gracefully
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);

    await mongoose.connection.close();
    process.exit(1);
  }
}

seed();