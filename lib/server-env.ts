export function getRequiredApiBase() {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE?.trim();
  if (apiBase) {
    return apiBase.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_API_BASE must be set in production.");
  }

  const fallback = "http://localhost:8000/api";
  return fallback.replace(/\/$/, "");
}
