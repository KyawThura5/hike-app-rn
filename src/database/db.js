import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "hike_tracker.db";

const CREATE_HIKES_TABLE = `
    CREATE TABLE IF NOT EXISTS hikes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        location TEXT NOT NULL,
        date TEXT NOT NULL,
        parkingAvailable TEXT NOT NULL,
        length REAL NOT NULL,
        unit TEXT NOT NULL, 
        difficulty TEXT NOT NULL,
        description TEXT,
        trailType TEXT, 
        parkingCost REAL 
    );
`;

export async function openDatabase() {
  try {
    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    console.log("Database opened successfully.");
    return db;
  } catch (error) {
    console.error("Failed to open database:", error);
    throw error;
  }
}

export async function initDatabase() {
  try {
    const db = await openDatabase();

    await db.execAsync(CREATE_HIKES_TABLE);

    console.log("Hikes table created or already exists.");
    return db;
  } catch (error) {
    console.error("Database initialization failed:", error);
    throw error;
  }
}
