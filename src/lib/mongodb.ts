import { MongoClient } from "mongodb";
import type { EnquiryFormValues } from "@/lib/validations";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export interface StoredEnquiryRecord {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: EnquiryFormValues["serviceRequired"];
  requirementDescription: string;
  createdAt: Date;
  source: string;
}

export async function saveEnquiryToMongo(
  record: StoredEnquiryRecord
): Promise<{ stored: boolean; id?: string }> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return { stored: false };
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    globalForMongo._mongoClientPromise = client.connect();
  }

  const client = await globalForMongo._mongoClientPromise;
  const dbName = process.env.MONGODB_DB_NAME?.trim() || "quasar_automation";
  const db = client.db(dbName);
  const result = await db.collection("enquiries").insertOne(record);
  return { stored: true, id: result.insertedId.toString() };
}
