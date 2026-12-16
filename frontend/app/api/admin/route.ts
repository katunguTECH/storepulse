import { timingSafeEqual } from "crypto";
import { getDashboardData } from "@/lib/db";

function passwordMatches(input: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  try {
    const { password } = await req.json();

    if (!passwordMatches(password)) {
      await new Promise((r) => setTimeout(r, 1000));
      return Response.json({ error: "Incorrect password" }, { status: 401 });
    }

    const data = await getDashboardData();
    return Response.json(data);
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Failed to load data" }, { status: 500 });
  }
}
