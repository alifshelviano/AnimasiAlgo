"use server";

import { highlightImportantVariables } from "@/ai/flows/highlight-important-variables";

export async function getImportantVariables(code: string): Promise<string[]> {
  if (!code) {
    return [];
  }
  try {
    const result = await highlightImportantVariables({ code });
    return result.variables;
  } catch (error) {
    console.error("Error getting important variables:", error);
    // Return an empty array or a default set of variables on error
    return [];
  }
}
