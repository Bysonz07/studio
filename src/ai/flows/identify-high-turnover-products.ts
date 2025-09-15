'use server';
/**
 * @fileOverview Identifies computer hardware products with a high turnover rate using AI.
 *
 * - identifyHighTurnoverProducts - A function that identifies products with high turnover rate.
 * - IdentifyHighTurnoverProductsInput - The input type for the identifyHighTurnoverProducts function.
 * - IdentifyHighTurnoverProductsOutput - The return type for the identifyHighTurnoverProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyHighTurnoverProductsInputSchema = z.object({
  incomingStockData: z
    .string()
    .describe('Data about incoming computer hardware stock, including product type, quantity, and arrival date.'),
  outgoingStockData: z
    .string()
    .describe('Data about outgoing computer hardware stock, including product type, quantity, and departure date.'),
  timePeriod: z.enum(['1 week', '1 month', '3 months']).describe('The time period to analyze.'),
});
export type IdentifyHighTurnoverProductsInput = z.infer<
  typeof IdentifyHighTurnoverProductsInputSchema
>;

const IdentifyHighTurnoverProductsOutputSchema = z.object({
  highTurnoverProducts: z
    .array(z.string())
    .describe('A list of computer hardware products with a high turnover rate.'),
  analysisSummary: z
    .string()
    .describe('A summary of the analysis performed to identify high turnover products.'),
});
export type IdentifyHighTurnoverProductsOutput = z.infer<
  typeof IdentifyHighTurnoverProductsOutputSchema
>;

export async function identifyHighTurnoverProducts(
  input: IdentifyHighTurnoverProductsInput
): Promise<IdentifyHighTurnoverProductsOutput> {
  return identifyHighTurnoverProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyHighTurnoverProductsPrompt',
  input: {schema: IdentifyHighTurnoverProductsInputSchema},
  output: {schema: IdentifyHighTurnoverProductsOutputSchema},
  prompt: `You are a warehouse stock analyst. Based on the incoming and outgoing stock data provided, identify computer hardware products with a high turnover rate for the given time period.

Incoming Stock Data: {{{incomingStockData}}}
Outgoing Stock Data: {{{outgoingStockData}}}
Time Period: {{{timePeriod}}}

Consider factors such as the quantity of products that arrived and departed within the specified time period.  Provide a list of high turnover products and a summary of your analysis.  Focus on products with significantly higher outgoing rates compared to incoming rates.  Make sure to return a JSON formatted response.

High Turnover Products:
Analysis Summary: `,
});

const identifyHighTurnoverProductsFlow = ai.defineFlow(
  {
    name: 'identifyHighTurnoverProductsFlow',
    inputSchema: IdentifyHighTurnoverProductsInputSchema,
    outputSchema: IdentifyHighTurnoverProductsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
