import { NextResponse } from "next/server";
import { getGitHubStats } from "@/lib/github-stats";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export async function GET() {
  const stats = await getGitHubStats("zahidhasantonmoy");
  return NextResponse.json(stats);
}
