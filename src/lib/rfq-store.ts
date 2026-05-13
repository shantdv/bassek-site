import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { RFQRequestRecord } from "@/types/rfq";

const DATA_DIRECTORY = path.join(process.cwd(), ".data");
const RFQ_STORE_FILE = path.join(DATA_DIRECTORY, "rfq-requests.json");

async function ensureStoreDirectory(): Promise<void> {
  await mkdir(DATA_DIRECTORY, { recursive: true });
}

async function readAllRequests(): Promise<RFQRequestRecord[]> {
  try {
    const contents = await readFile(RFQ_STORE_FILE, "utf8");
    const parsed = JSON.parse(contents) as RFQRequestRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeAllRequests(records: RFQRequestRecord[]): Promise<void> {
  await ensureStoreDirectory();
  await writeFile(RFQ_STORE_FILE, JSON.stringify(records, null, 2), "utf8");
}

export async function saveRFQRequest(record: RFQRequestRecord): Promise<void> {
  const existing = await readAllRequests();
  existing.unshift(record);
  await writeAllRequests(existing);
}

export async function getRFQRecordByPacketId(
  packetId: string
): Promise<RFQRequestRecord | undefined> {
  const records = await readAllRequests();
  return records.find((record) => record.packet.id === packetId);
}
