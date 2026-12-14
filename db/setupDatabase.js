const fs = require("node:fs");
const path = require("node:path");
const Database = require("better-sqlite3");
const crypto = require("node:crypto");

const projectRoot = path.join(__dirname, "..");
const envPath = path.join(projectRoot, ".env");
const databasePath = path.join(__dirname, "helpdeskpro.db");
const schemaPath = path.join(__dirname, "schema.sql");
const seedPath = path.join(__dirname, "seed.sql");

if (!fs.existsSync(envPath)) {
    const sessionSecret = crypto.randomBytes(32).toString("hex");
  
    fs.writeFileSync(
      envPath,
      `SESSION_SECRET=${sessionSecret}\n`,
      "utf8"
    );
  
    console.log("Created .env with a new session secret.");
  } else {
    console.log(".env already exists. Existing file preserved.");
  }

if (fs.existsSync(databasePath)) {
  console.log("Database already exists. Setup skipped.");
  process.exit(0);
}

const database = new Database(databasePath);

try {
  const schemaSql = fs.readFileSync(schemaPath, "utf8");
  const seedSql = fs.readFileSync(seedPath, "utf8");

  database.exec(schemaSql);
  database.exec(seedSql);

  console.log("HelpDeskPro database created successfully.");
} catch (error) {
  console.error("Database setup failed:", error.message);

  database.close();

  if (fs.existsSync(databasePath)) {
    fs.unlinkSync(databasePath);
  }

  process.exit(1);
}

database.close();