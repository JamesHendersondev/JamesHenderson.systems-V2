import { AppError } from "@/server/errors";

export const readJsonWithLimit = async (request: Request, maxBytes: number): Promise<unknown> => {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new AppError("Request body exceeds maximum byte limit", {
        status: 413,
        code: "PAYLOAD_TOO_LARGE",
        publicDetail: "Request payload is too large.",
      });
    }
  }

  const body = request.body;
  if (body === null) {
    throw new AppError("Request body is empty", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
    });
  }

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      throw new AppError("Streamed request body exceeds maximum byte limit", {
        status: 413,
        code: "PAYLOAD_TOO_LARGE",
        publicDetail: "Request payload is too large.",
      });
    }
    chunks.push(value);
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder().decode(combined).trim();
  if (text === "") {
    throw new AppError("Request body is empty", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
    });
  }

  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    throw new AppError("Malformed JSON request body", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
      cause: error,
    });
  }
};
