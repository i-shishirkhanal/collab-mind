/** The report endpoint (and its saved output) carries the text in `report_markdown`. */
export function reportMarkdown(data: unknown): string {
  const text = (data as { report_markdown?: unknown } | null | undefined)?.report_markdown;
  return typeof text === "string" ? text : "";
}

/** What to tell the user when a studio request fails. */
export function studioErrorMessage(err: unknown, fallback: string): string {
  const message = err instanceof Error ? err.message : "";
  if (message === "CONNECTION_FAILED") return "Could not reach the server. Check your connection and try again.";
  return message && message !== "UNAUTHORIZED" ? message : fallback;
}
