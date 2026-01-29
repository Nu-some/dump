'use server';

/**
 * @fileOverview Provides an AI-powered tool to recommend optimal CDN configurations.
 *
 * - getIntelligentCDNConfiguration - A function that returns CDN configuration recommendations.
 * - IntelligentCDNConfigurationInput - The input type for the getIntelligentCDNConfiguration function.
 * - IntelligentCDNConfigurationOutput - The return type for the getIntelligentCDNConfiguration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentCDNConfigurationInputSchema = z.object({
  usagePatterns: z
    .string()
    .describe('Description of the CDN usage patterns, including traffic volume, geographic distribution, and types of content delivered.'),
  performanceMetrics: z
    .string()
    .describe('Key performance metrics such as latency, bandwidth usage, and request success rates.'),
  existingConfiguration: z
    .string()
    .optional()
    .describe('Optional details about the existing CDN configuration.'),
});

export type IntelligentCDNConfigurationInput = z.infer<
  typeof IntelligentCDNConfigurationInputSchema
>;

const IntelligentCDNConfigurationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('AI-driven recommendations for optimizing CDN configuration, including specific settings and strategies.'),
  explanation: z
    .string()
    .describe('Explanation of why these configurations are recommended.'),
});

export type IntelligentCDNConfigurationOutput = z.infer<
  typeof IntelligentCDNConfigurationOutputSchema
>;

export async function getIntelligentCDNConfiguration(
  input: IntelligentCDNConfigurationInput
): Promise<IntelligentCDNConfigurationOutput> {
  return intelligentCDNConfigurationFlow(input);
}

const intelligentCDNConfigurationPrompt = ai.definePrompt({
  name: 'intelligentCDNConfigurationPrompt',
  input: {schema: IntelligentCDNConfigurationInputSchema},
  output: {schema: IntelligentCDNConfigurationOutputSchema},
  prompt: `You are an AI expert in CDN configuration optimization.

  Based on the provided usage patterns, performance metrics, and existing configuration, provide actionable recommendations for optimizing the CDN.

  Usage Patterns: {{{usagePatterns}}}
  Performance Metrics: {{{performanceMetrics}}}
  Existing Configuration: {{{existingConfiguration}}}

  Provide the recommendations in a structured format, including specific settings and strategies, along with clear explanations for each recommendation.

  Ensure the recommendations are tailored to improve CDN efficiency, reduce latency, and enhance overall performance.

  Respond with a JSON object that contains keys for "recommendations" and "explanation".
  `,
});

const intelligentCDNConfigurationFlow = ai.defineFlow(
  {
    name: 'intelligentCDNConfigurationFlow',
    inputSchema: IntelligentCDNConfigurationInputSchema,
    outputSchema: IntelligentCDNConfigurationOutputSchema,
  },
  async input => {
    const {output} = await intelligentCDNConfigurationPrompt(input);
    return output!;
  }
);
