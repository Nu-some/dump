"use server";

import {
  getIntelligentCDNConfiguration,
  type IntelligentCDNConfigurationInput,
  type IntelligentCDNConfigurationOutput,
} from "@/ai/flows/intelligent-cdn-configuration";

export async function generateCdnConfiguration(
  input: IntelligentCDNConfigurationInput
): Promise<IntelligentCDNConfigurationOutput> {
  try {
    const result = await getIntelligentCDNConfiguration(input);
    return result;
  } catch (error) {
    console.error("Error generating CDN configuration:", error);
    throw new Error("Failed to generate CDN configuration. Please try again.");
  }
}
