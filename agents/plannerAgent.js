import { model } from "./model.js";

export async function plannerAgent(task) {
  const response = await model.invoke(
    `As a travel planner, analyze this request and break it into actionable steps. ` +
    `Include destination highlights, best travel periods, and a day-by-day outline: ${task}`
  );
  return response.content;
}
