import db from "./client.js";
import { createTask } from "./queries/tasks.js";
import { createUser } from "./queries/users.js";

await seed();
console.log("🌱 Database seeded.");
process.exit(0);

async function seed() {
  await db.query("DELETE FROM tasks;");
  await db.query("DELETE FROM users;");

  const user = await createUser("lucas", "password123");

  await createTask("Finish backend project", false, user.id);
  await createTask("Review pull requests", true, user.id);
  await createTask("Plan next weekend trip", false, user.id);
}
