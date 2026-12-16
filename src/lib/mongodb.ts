import { MongoClient, type Collection } from "mongodb";

// 링크별 클릭 수 문서: { _id: 링크 id, count: 누적 클릭 수 }
export type ClickDoc = { _id: string; count: number };

// 개발 중 핫 리로드 때마다 새 연결이 생기지 않도록 전역에 한 번만 만들어 재사용한다
const globalForMongo = globalThis as unknown as { _mongoClientPromise?: Promise<MongoClient> };

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인해 주세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 캐시를 비운다
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

// DB 이름을 고정해 둔다: URI에 /linknamu가 빠져 있어도 로컬·배포가 같은 DB를 쓰도록
const DB_NAME = "linknamu";

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}
