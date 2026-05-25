import { model } from "./model.js";

export async function hotelAgent(task) {
  const response = await model.invoke(
    `As a hotel specialist, recommend the best accommodations for this trip. ` +
    `Include price ranges, neighborhoods, and booking platforms: ${task}`
  );
  return response.content;
}
