import { model } from "./model.js";

export async function flightAgent(task) {
  const response = await model.invoke(
    `As a flight specialist, suggest the best flight options for this trip. ` +
    `Include airlines, approximate prices, layover tips, and booking advice: ${task}`
  );
  return response.content;
}
