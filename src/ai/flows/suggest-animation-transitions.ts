'use server';

/**
 * @fileOverview A GenAI-powered tool that suggests optimal GSAP animation transitions for React Flow graph elements.
 *
 * - suggestAnimationTransitions - A function that suggests GSAP animation transitions.
 * - SuggestAnimationTransitionsInput - The input type for the suggestAnimationTransitions function.
 * - SuggestAnimationTransitionsOutput - The return type for the suggestAnimationTransitions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAnimationTransitionsInputSchema = z.object({
  currentState: z
    .string()
    .describe('The current state of the React Flow graph element.'),
  desiredEffect: z
    .string()
    .describe('The desired animation effect for the graph element.'),
});
export type SuggestAnimationTransitionsInput = z.infer<
  typeof SuggestAnimationTransitionsInputSchema
>;

const SuggestAnimationTransitionsOutputSchema = z.object({
  transitionSuggestions: z
    .string()
    .describe(
      'A suggestion for GSAP animation transitions based on the current state and desired effect.'
    ),
});
export type SuggestAnimationTransitionsOutput = z.infer<
  typeof SuggestAnimationTransitionsOutputSchema
>;

export async function suggestAnimationTransitions(
  input: SuggestAnimationTransitionsInput
): Promise<SuggestAnimationTransitionsOutput> {
  return suggestAnimationTransitionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAnimationTransitionsPrompt',
  input: {schema: SuggestAnimationTransitionsInputSchema},
  output: {schema: SuggestAnimationTransitionsOutputSchema},
  prompt: `You are an expert in UI/UX animations using GSAP.

  Based on the current state of a React Flow graph element and the desired animation effect, suggest the optimal GSAP animation transitions.

Current State: {{{currentState}}}
Desired Effect: {{{desiredEffect}}}

Suggest the best GSAP transition:`,
});

const suggestAnimationTransitionsFlow = ai.defineFlow(
  {
    name: 'suggestAnimationTransitionsFlow',
    inputSchema: SuggestAnimationTransitionsInputSchema,
    outputSchema: SuggestAnimationTransitionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
