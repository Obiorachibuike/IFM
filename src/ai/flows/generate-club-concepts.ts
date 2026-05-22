'use server';
/**
 * @fileOverview A GenAI tool for players to draft initial club strategy, mascot concepts, and squad ethos.
 *
 * - generateClubConcepts - A function that handles the generation of club concepts.
 * - GenerateClubConceptsInput - The input type for the generateClubConcepts function.
 * - GenerateClubConceptsOutput - The return type for the generateClubConcepts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateClubConceptsInputSchema = z.object({
  preferredGameplayStyle: z
    .string()
    .describe('The player\'s preferred gameplay style for their club.'),
});
export type GenerateClubConceptsInput = z.infer<
  typeof GenerateClubConceptsInputSchema
>;

const GenerateClubConceptsOutputSchema = z.object({
  clubStrategy: z
    .string()
    .describe('A detailed strategy for the club based on the gameplay style.'),
  mascotConcept: z
    .string()
    .describe('A creative concept for the club\'s mascot.'),
  squadEthos: z
    .string()
    .describe('The core values and philosophy that define the squad.'),
});
export type GenerateClubConceptsOutput = z.infer<
  typeof GenerateClubConceptsOutputSchema
>;

export async function generateClubConcepts(
  input: GenerateClubConceptsInput
): Promise<GenerateClubConceptsOutput> {
  return generateClubConceptsFlow(input);
}

const generateClubConceptsPrompt = ai.definePrompt({
  name: 'generateClubConceptsPrompt',
  input: {schema: GenerateClubConceptsInputSchema},
  output: {schema: GenerateClubConceptsOutputSchema},
  prompt: `You are an AI Club Architect for the game Invincible FM. Your task is to help new players kickstart their club creation process by generating initial ideas for their club's strategy, mascot concepts, and squad ethos.

The player has described their preferred gameplay style. Use this as the primary guide to create cohesive and inspiring concepts.

Preferred Gameplay Style: {{{preferredGameplayStyle}}}

Based on this style, generate the following:
1.  **Club Strategy**: A tactical approach and overall plan for how the club will play and succeed.
2.  **Mascot Concept**: A creative and fitting mascot idea, including its appearance and personality.
3.  **Squad Ethos**: The core values, principles, and team spirit that will define the squad.

Ensure your output is well-structured and aligns with the competitive and energetic spirit of Invincible FM.`,
});

const generateClubConceptsFlow = ai.defineFlow(
  {
    name: 'generateClubConceptsFlow',
    inputSchema: GenerateClubConceptsInputSchema,
    outputSchema: GenerateClubConceptsOutputSchema,
  },
  async input => {
    const {output} = await generateClubConceptsPrompt(input);
    return output!;
  }
);
