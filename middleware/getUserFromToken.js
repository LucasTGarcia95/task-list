import { getUserById } from "#db/queries/users";
import { verifyToken } from "#utils/jwt";

/** Attaches the user to the request if a valid token is provided */
export default async function getUserFromToken(req, res, next) {
  const authorization = req.get("authorization");

  if (!authorization || !authorization.startsWith("Bearer ")) {
    req.user = null;
    return next();
  }

  const token = authorization.split(" ")[1];

  try {
    const { id } = verifyToken(token);
    const user = await getUserById(id);

    req.user = user || null;
    next();
  } catch (e) {
    console.error(e);
    // Do NOT send 401 here — just treat as no user
    req.user = null;
    next();
  }
}
