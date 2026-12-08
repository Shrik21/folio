function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function normalizeApiError(
  payload: unknown,
  status = 500,
  fallback = "Something went wrong. Please try again.",
) {
  const safeMessage = (value: unknown): string | undefined => {
    if (typeof value !== "string") return;
    const message = value.trim();
    if (!message || message.length > 500 || /<\/?[a-z][^>]*>/i.test(message)) return;
    return message;
  };
  const unavailable = [502, 503, 504].includes(status)
    ? "The service is temporarily unavailable or starting up. Please try again in a minute."
    : fallback;
  if (typeof payload === "string" && payload.trim()) {
    return { status, message: safeMessage(payload) || unavailable };
  }
  if (isRecord(payload)) {
    if (typeof payload.message === "string" && payload.message.trim()) {
      return { status, message: safeMessage(payload.message) || unavailable };
    }
    if (typeof payload.error === "string" && payload.error.trim()) {
      return { status, message: safeMessage(payload.error) || unavailable };
    }
  }
  if (payload instanceof Error && payload.message.trim()) {
    return { status, message: safeMessage(payload.message) || unavailable };
  }
  return { status, message: unavailable };
}

export async function readError(response: Response, fallback: string) {
  const text = await response.text();
  try {
    return normalizeApiError(JSON.parse(text), response.status, fallback).message;
  } catch {
    return normalizeApiError(text, response.status, fallback).message;
  }
}
