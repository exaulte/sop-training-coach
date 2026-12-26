import { getRuntimeMode } from "@/lib/mode";

export async function GET() {
  return Response.json({ mode: getRuntimeMode() });
}
