import { getLlmProvider, getRuntimeMode } from "@/lib/mode";

export async function GET() {
  return Response.json({
    mode: getRuntimeMode(),
    provider: getLlmProvider(),
  });
}
