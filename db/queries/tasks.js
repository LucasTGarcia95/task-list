import db from "../client.js";

export async function createTask(title, done, userId) {
  const result = await db.query(
    `
      INSERT INTO tasks (title, done, user_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `,
    [title, done, userId],
  );

  return result.rows[0];
}

export async function getTasksByUserId(userId) {
  const result = await db.query(
    `
      SELECT *
      FROM tasks
      WHERE user_id = $1
      ORDER BY id;
    `,
    [userId],
  );

  return result.rows;
}

export async function getTaskById(id) {
  const result = await db.query(
    `
      SELECT *
      FROM tasks
      WHERE id = $1;
    `,
    [id],
  );

  return result.rows[0];
}

export async function updateTask(id, title, done) {
  const result = await db.query(
    `
      UPDATE tasks
      SET title = $1,
          done = $2
      WHERE id = $3
      RETURNING *;
    `,
    [title, done, id],
  );

  return result.rows[0];
}

export async function deleteTask(id) {
  const result = await db.query(
    `
      DELETE FROM tasks
      WHERE id = $1
      RETURNING *;
    `,
    [id],
  );

  return result.rows[0];
}
