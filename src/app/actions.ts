"use server";

import { highlightImportantVariables } from "@/ai/flows/highlight-important-variables";
import { tracePythonCode } from "@/ai/flows/trace-python-code";
import type { ExecutionTrace } from "@/lib/types";

export async function getImportantVariables(
  code: string,
  language: "javascript" | "python"
): Promise<string[]> {
  if (!code) {
    return [];
  }
  try {
    const result = await highlightImportantVariables({ code, language });
    return result.variables;
  } catch (error) {
    console.error("Error getting important variables:", error);
    return [];
  }
}

export async function getPythonTrace(
  code: string,
  input: string
): Promise<ExecutionTrace> {
  try {
    const result = await tracePythonCode({ code, input });
    return result;
  } catch (error) {
    console.error("Error getting python trace:", error);
    return { steps: [], result: null };
  }
}
