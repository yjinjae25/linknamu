import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

// 해당 링크의 클릭 수를 1 증가
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  // 등록된 링크 id만 허용
  if (!links.some((l) => l.id === params.id)) {
    return NextResponse.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }
  try {
    const col = await getClicksCollection();
    const doc = await col.findOneAndUpdate(
      { _id: params.id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id: params.id, count: doc?.count ?? 1 });
  } catch {
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
