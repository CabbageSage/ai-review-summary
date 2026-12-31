import { streamReviewSummary } from "@/lib/ai-summary";
import { getProduct } from "@/lib/sample-data";
import { createTextStreamResponse, toTextStream } from "ai";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  let product;
  try {
    product = getProduct(slug);
  } catch {
    return new Response("Product not found", { status: 404 });
  }

  const result = await streamReviewSummary(product);

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
  });
}
