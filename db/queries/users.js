import db from "../client.js";
import bcrypt from "bcrypt";

//create a new user w/ hashed password
//returns: { id, username }
export async function createUser(username, password) {
  const hashed = await bcrypt.hash(password, 10);

  const result = await db.query(
    `
            INSERT INTO users (username, password)
            VALUES ($1, $2)
            RETURNING id, username;
        `,
    [username, hashed],
  );

  return result.rows[0];
}

//get a user by username
//returns id, username, and password
export async function getUserByUsername(username) {
  const result = await db.query(
    `
            SELECT *
            FROM users
            WHERE username = $1;
        `,
    [username],
  );

  return result.rows[0];
}

// get a user by ID (using jwt)
export async function getUserById(id) {
  const result = await db.query(
    `
            SELECT id, username
            FROM users
            WHERE id = $1;
        `,
    [id],
  );

  return result.rows[0];
}
