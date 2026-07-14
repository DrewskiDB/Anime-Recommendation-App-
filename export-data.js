const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

async function exportData() {
  const host = process.env.DB_HOST || "localhost";
  const user = process.env.DB_USER || "root";
  const password = process.env.DB_PASSWORD || "";
  const database = process.env.DB_NAME || "bryan_anime_recs";
  const outputPath = path.join(__dirname, "public", "data", "anime-data.json");

  const connection = await mysql.createConnection({ host, user, password, database });

  const [genres] = await connection.query(
    "SELECT genre_id, genre_name FROM genres ORDER BY genre_name"
  );

  const [anime] = await connection.query(
    "SELECT anime_id, title, release_year, author, about, image_url, genre_id FROM anime ORDER BY genre_id, release_year DESC"
  );

  const payload = { genres, anime };

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2));

  console.log(`Exported ${anime.length} anime entries and ${genres.length} genres to ${outputPath}`);

  await connection.end();
}

exportData().catch((err) => {
  console.error("Failed to export MySQL data:", err);
  process.exit(1);
});
