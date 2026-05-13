import { createRFQRecord } from "@/lib/rfq";
import { saveRFQRequest } from "@/lib/rfq-store";
import type { RFQFormInput, RFQSubmissionResponse } from "@/types/rfq";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = (await request.json()) as RFQFormInput;
    const record = createRFQRecord(input);
    await saveRFQRequest(record);

    const response: RFQSubmissionResponse = {
      request: record,
      packet: record.packet,
      salesPreview: record.salesPreview,
    };

    return Response.json(response, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to submit this RFQ right now.";

    return Response.json({ error: message }, { status: 400 });
  }
}
