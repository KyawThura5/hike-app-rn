import { initDatabase } from "../database/db";

let db;

export async function initializeHikeDB() {
  if (!db) {
    db = await initDatabase();
  }
  return db;
}

export async function addHike(hikeData) {
  await initializeHikeDB();

  const {
    name,
    location,
    date,
    parkingAvailable,
    length,
    unit,
    difficulty,
    description,
    trailType,
    parkingCost,
  } = hikeData;

  const INSERT_HIKE = `
    INSERT INTO hikes (
      name, location, date, parkingAvailable, length, unit, difficulty, description, trailType, parkingCost
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  try {
    const result = await db.runAsync(INSERT_HIKE, [
      name,
      location,
      date,
      parkingAvailable,
      length,
      unit,
      difficulty,
      description,
      trailType,
      parkingCost,
    ]);

    console.log(`Hike added successfully with ID: ${result.lastInsertRowId}`);
    return result.lastInsertRowId;
  } catch (error) {
    console.error("Failed to add hike:", error);
    throw new Error("Database insertion failed.");
  }
}

export async function getAllHikes() {
  await initializeHikeDB();

  try {
    const result = await db.getAllAsync(
      "SELECT * FROM hikes ORDER BY date DESC;"
    );
    return result;
  } catch (error) {
    console.error("Failed to fetch hikes:", error);
    return [];
  }
}

export async function getHikeById(id) {
  await initializeHikeDB();

  try {
    const result = await db.getFirstAsync("SELECT * FROM hikes WHERE id = ?", [
      id,
    ]);
    if (!result) {
      throw new Error(`Hike with ID ${id} not found.`);
    }
    return result;
  } catch (error) {
    console.error("Failed to fetch hike by ID:", error);
    throw error;
  }
}

export async function updateHike(id, updateData) {
  await initializeHikeDB();

  const {
    name,
    location,
    date,
    parkingAvailable,
    length,
    unit,
    difficulty,
    description,
    trailType,
    parkingCost,
  } = updateData;

  const UPDATE_HIKE = `
    UPDATE hikes SET
      name = ?,
      location = ?,
      date = ?,
      parkingAvailable = ?,
      length = ?,
      unit = ?,
      difficulty = ?,
      description = ?,
      trailType = ?,
      parkingCost = ?
    WHERE id = ?
  `;

  try {
    const result = await db.runAsync(UPDATE_HIKE, [
      name,
      location,
      date,
      parkingAvailable,
      length,
      unit,
      difficulty,
      description,
      trailType,
      parkingCost,
      id,
    ]);

    console.log(`Hike with ID ${id} updated successfully.`);
    return result.changes;
  } catch (error) {
    console.error("Failed to update hike:", error);
    throw new Error("Database update failed.");
  }
}

export async function deleteHike(id) {
  await initializeHikeDB();
  try {
    const result = await db.runAsync("DELETE FROM hikes WHERE id = ?", [id]);
    console.log(`Hike with ID ${id} deleted successfully.`);
    return result;
  } catch (error) {
    console.error("Failed to delete hike:", error);
    throw new Error("Database deletion failed.");
  }
}

export async function resetHikeTable() {
  await initializeHikeDB();
  try {
    await db.execAsync("DROP TABLE IF EXISTS hikes;");
    console.log("Hikes table dropped successfully.");
    await db.execAsync(`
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
    `);
    console.log("Hikes table has been reset successfully.");
  } catch (error) {
    console.error("Failed to reset hikes table:", error);
    throw new Error("Database reset failed.");
  }
}
