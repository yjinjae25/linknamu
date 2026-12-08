import { MongoClient } from "mongodb";

// 개발 모드의 핫 리로드에서도 연결이 중복 생성되지 않도록 전역에 캐시
const globalForMongo = globalThis as unknown as {
  _mongoClient?: Promise<MongoClient>;
};

// 모듈을 불러올 때가 아니라 실제로 쓸 때 연결 -> 환경 변수가 없는 빌드 단계에서도 오류가 나지 않음
function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되어 있지 않습니다.");
  }
  return (globalForMongo._mongoClient ??= new MongoClient(uri).connect());
}

export async function getClicksCollection() {
  const client = await getClient();
  return client.db().collection<{ _id: string; count: number }>("clicks");
}
