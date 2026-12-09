import { createClient } from "@libsql/client/web";

const url = import.meta.env.BUNNY_DATABASE_URL!;
const authToken = import.meta.env.BUNNY_DATABASE_AUTH_TOKEN!;

if (!url) {
  throw new Error("BUNNY_DATABASE_URL is not set (check your .env file).");
}
if (!authToken) {
  throw new Error("BUNNY_DATABASE_AUTH_TOKEN is not set (check your .env file).");
}

export const client = createClient({ url, authToken });

export function getUsers() {
  return client.execute("SELECT * FROM users");
}

export function createUsersTable() {
  return client.execute(`
CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT,
    email         TEXT NOT NULL UNIQUE,
    created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);`);
}

const testUsers = [
  { name: "Alice Example", email: "alice@example.com" },
  { name: "Bob Example", email: "bob@example.com" },
  { name: "Charlie Example", email: "charlie@example.com" },
];

export function insertTestUsers() {
  return client.batch(
    testUsers.map((u) => ({
      sql: "INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)",
      args: [u.name, u.email],
    })),
    "write",
  );
}
