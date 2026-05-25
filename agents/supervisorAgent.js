import { plannerAgent } from "./plannerAgent.js";
import { reviewerAgent } from "./reviewerAgent.js";
import { flightAgent } from "./flightAgent.js";
import { hotelAgent } from "./hotelAgent.js";

export async function supervisorAgent(task, emit) {
  emit("planner_start");
  const plan = await plannerAgent(task);
  emit("planner_done", plan);

  emit("parallel_start");
  const [reviews, flights, hotels] = await Promise.all([
    reviewerAgent(task).then(r => { emit("reviews_done", r); return r; }),
    flightAgent(task).then(r => { emit("flights_done", r); return r; }),
    hotelAgent(task).then(r => { emit("hotels_done", r); return r; }),
  ]);

  emit("done", { plan, reviews, flights, hotels });
}
