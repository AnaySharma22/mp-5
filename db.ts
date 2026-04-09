import { Collection, Db, MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
  throw new Error("Please define MONGO_URI in .env.local");
}

const DB_NAME = "url-shortener";

export const LINKS_COLLECTION = "links-collection";

declare global {
  var _mongoClient: MongoClient | undefined;
}

if (!global._mongoClient) {
  global._mongoClient = new MongoClient(MONGO_URI, {
    tls: true,
    tlsAllowInvalidCertificates: true,
  });
}

const client = global._mongoClient as MongoClient;

export default async function getCollection(
  collectionName: string
): Promise<Collection> {
  await client.connect();
  const db: Db = client.db(DB_NAME);
  return db.collection(collectionName);
}