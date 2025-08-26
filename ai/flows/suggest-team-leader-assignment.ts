
'use server';
/**
 * @fileOverview A team leader suggestion AI agent.
 *
 * This file defines the AI flow for suggesting a team leader based on project requirements and available skills.
 *
 * - suggestTeamLeaderAssignment - A function that handles the team leader suggestion process.
 * - SuggestTeamLeaderAssignmentInput - The input type for the suggestTeamLeaderAssignment function.
 * - SuggestTeamLeaderAssignmentOutput - The return type for the suggestTeamLeaderAssignment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const SuggestTeamLeaderAssignmentInputSchema = z.object({
  projectRequirements: z
    .string()
    .describe('The detailed requirements of the project.'),
  teamLeaderSkills: z
    .array(z.string())
    .describe('A list of available team leaders and their skills.'),
  teamLeaderAvailability: z
    .string()
    .describe('Information about the availability of the team leaders.'),
});
export type SuggestTeamLeaderAssignmentInput = z.infer<
  typeof SuggestTeamLeaderAssignmentInputSchema
>;

const SuggestTeamLeaderAssignmentOutputSchema = z.object({
  suggestedTeamLeader: z
    .string()
    .describe('The name of the suggested team leader.'),
  reasoning: z
    .string()
    .describe(
      'A detailed explanation of why this team leader was chosen, considering their skills, availability, and project fit.'
    ),
});
export type SuggestTeamLeaderAssignmentOutput = z.infer<
  typeof SuggestTeamLeaderAssignmentOutputSchema
>;

export async function suggestTeamLeaderAssignment(
  input: SuggestTeamLeaderAssignmentInput
): Promise<SuggestTeamLeaderAssignmentOutput> {
  return suggestTeamLeaderAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTeamLeaderPrompt',
  input: { schema: SuggestTeamLeaderAssignmentInputSchema },
  output: { schema: SuggestTeamLeaderAssignmentOutputSchema },
  prompt: `You are an expert project coordinator responsible for assigning team leaders to new projects.

Your task is to analyze the project requirements, the available team leaders' skills, and their current availability to suggest the most suitable person for the role.

- Project Requirements: {{{projectRequirements}}}
- Available Team Leaders and Skills: {{{json teamLeaderSkills}}}
- Team Leader Availability: {{{teamLeaderAvailability}}}

Based on this information, provide the name of the best team leader for the project and a clear, concise reasoning for your choice. Consider how the leader's skills match the project's needs and if their availability is appropriate.
`,
});

const suggestTeamLeaderAssignmentFlow = ai.defineFlow(
  {
    name: 'suggestTeamLeaderAssignmentFlow',
    inputSchema: SuggestTeamLeaderAssignmentInputSchema,
    outputSchema: SuggestTeamLeaderAssignmentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
