import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 링크별 클릭 수를 JSON으로 확인하는 API입니다. 예: GET /api/clicks
export async function GET() {
  await connection();
  const counts = await getClickCounts();
  if (!counts) {
    return Response.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  return Response.json(
    profile.links.map((link) => ({
      id: link.id,
      title: link.title,
      clicks: counts[link.id] ?? 0,
    })),
  );
}
