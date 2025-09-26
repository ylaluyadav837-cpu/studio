'use server';

/**
 * @fileOverview Profile verification AI agent.
 *
 * - verifyProfile - A function that verifies a user profile.
 * - VerifyProfileInput - The input type for the verifyProfile function.
 * - VerifyProfileOutput - The return type for the verifyProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyProfileInputSchema = z.object({
  profileDescription: z
    .string()
    .describe('A description of the user profile to be verified.'),
});

export type VerifyProfileInput = z.infer<typeof VerifyProfileInputSchema>;

const VerifyProfileOutputSchema = z.object({
  isVerified: z
    .boolean()
    .describe('Whether or not the profile is likely to be verified.'),
  verificationReason: z
    .string()
    .describe('The reason for the verification result.'),
});

export type VerifyProfileOutput = z.infer<typeof VerifyProfileOutputSchema>;

export async function verifyProfile(
  input: VerifyProfileInput
): Promise<VerifyProfileOutput> {
  return verifyProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyProfilePrompt',
  input: {schema: VerifyProfileInputSchema},
  output: {schema: VerifyProfileOutputSchema},
  prompt: `You are an AI-powered tool that verifies user profiles for a neighborhood community app.

You will receive a description of the user profile and determine if it is likely to be a verified profile or not.

Consider factors such as completeness, consistency, and trustworthiness of the information provided in the profile description.

Profile Description: {{{profileDescription}}} `,
});

const verifyProfileFlow = ai.defineFlow(
  {
    name: 'verifyProfileFlow',
    inputSchema: VerifyProfileInputSchema,
    outputSchema: VerifyProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
