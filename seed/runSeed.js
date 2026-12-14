require("dotenv").config();
const mongoose = require("mongoose");
const { Scholarship } = require("../models/Scholarship");
const { SCHOLARSHIP_SEEDS } = require("./scholarshipsSeed");

async function seedIfEmpty() {
  const count = await Scholarship.countDocuments();
  if (count === 0) {
    await Scholarship.insertMany(SCHOLARSHIP_SEEDS);
    console.log(`Seeded ${SCHOLARSHIP_SEEDS.length} Indian scholarship records into MongoDB.`);
    return SCHOLARSHIP_SEEDS.length;
  }
  return 0;
}

if (require.main === module) {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/career_guidance_portal";
  mongoose
    .connect(uri)
    .then(async () => {
      const existing = await Scholarship.countDocuments();
      if (existing > 0) {
        console.log(`Database already has ${existing} scholarship records. No changes made.`);
      } else {
        await Scholarship.insertMany(SCHOLARSHIP_SEEDS);
        console.log(`Inserted ${SCHOLARSHIP_SEEDS.length} scholarship records.`);
      }
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seed error:", err.message);
      process.exit(1);
    });
}

module.exports = { seedIfEmpty };
