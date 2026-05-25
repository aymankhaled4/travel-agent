import { model } from "./model.js";

export async function reviewerAgent(task) {
  const response = await model.invoke(
    `As a travel reviewer, provide honest reviews and ratings for destinations ` +
    `related to this trip. Include safety tips, local customs, and must-see spots: ${task}`
  );
  return response.content;
}
