import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error(".env.local에 MONGODB_URI가 설정되어 있지 않습니다.");
}

// 개발 모드의 핫 리로드에서도 연결이 중복 생성되지 않도록 전역에 캐시
const globalForMongo = globalThis as unknown as {
  _mongoClient?: Promise<MongoClient>;
};

const clientPromise =
  globalForMongo._mongoClient ?? (globalForMongo._mongoClient = new MongoClient(uri).connect());

export async function getClicksCollection() {
  const client = await clientPromise;
  return client.db().collection<{ _id: string; count: number }>("clicks");
}
