import { Context, Next } from "hono";
import { verify } from "hono/jwt";
import { Bindings, Variables } from "../configs/workers";

export const auth = async (
  ctx: Context<{ Bindings: Bindings; Variables: Variables }>,
  next: Next
) => {
  const authorization = ctx.req.header("Authorization");
  const token = authorization?.replace("Bearer ", "");

  if (!token) {
    return ctx.json({ message: "Unauthorized" }, 401);
  }

  try {
    const payload = await verify(token, ctx.env.JWT_SECRET, "HS256");
    ctx.set("jwtPayload", payload as { id: string });
  } catch {
    return ctx.json({ message: "Unauthorized" }, 401);
  }

  await next();
};
