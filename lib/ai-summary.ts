import { generateText } from "ai";
import { io } from "next/cache";
import { Product } from "./types";

export async function summarizeReviews(product: Product): Promise<string> {
  await io();

  const prompt = `Summarize the following customer reviews for the ${product.name} product:

${product.reviews.map((review) => review.review).join("\n\n")}

Provide a concise summary of the main themes and sentiments in 2-3 sentences.`;

  try {
    const { text } = await generateText({
      model: "nvidia/nemotron-3.5-lightning-free",
      prompt,
    });

    return text;
  } catch (error) {
    console.error("Failed to generate summary:", error);
    throw new Error("Unable to generate review summary. Please try again.");
  }
}
