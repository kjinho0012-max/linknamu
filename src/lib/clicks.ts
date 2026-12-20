import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

async function collection() {
  const db = await getDb();
  return db?.collection<ClickDoc>("clicks") ?? null;
}

/** 링크 클릭 수를 1 올립니다. DB가 설정되지 않았거나 실패해도 예외를 던지지 않습니다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const clicks = await collection();
    if (!clicks) {
      console.warn("MONGODB_URI가 설정되지 않아 클릭 수를 저장하지 않았습니다.");
      return;
    }
    await clicks.updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
  }
}

/** 링크 ID별 클릭 수를 반환합니다. DB가 없으면 null을 반환합니다. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  const clicks = await collection();
  if (!clicks) return null;
  const docs = await clicks.find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}
