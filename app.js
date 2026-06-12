import express from "express";
import morgan from "morgan";

import getUserFromToken from "#middleware/getUserFromToken";
import usersRouter from "#api/users";
import tasksRouter from "#api/tasks";

const app = express();

export default app;

app.use(morgan("dev"));
app.use(express.json());

app.use(getUserFromToken);

app.use("/users", usersRouter);
app.use("/tasks", tasksRouter);

app.get("/", (req, res) => {
  res.send({ message: "TaskList API is running" });
});

app.use((err, req, res, next) => {
  switch (err.code) {
    // Invalid type
    case "22P02":
      return res.status(400).send(err.message);
    // Unique constraint violation
    case "23505":
    // Foreign key violation
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
