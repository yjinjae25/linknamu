import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// 모든 링크의 클릭 수를 { [id]: count } 형태로 한 번에 반환
export async function GET() {
  try {
    const col = await getClicksCollection();
    const docs = await col.find().toArray();
    const counts: Record<string, number> = {};
    for (const d of docs) counts[d._id] = d.count;
    return NextResponse.json(counts);
  } catch {
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
