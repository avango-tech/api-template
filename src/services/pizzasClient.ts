import axios from "axios";

const Base = process.env.PIZZA_API_BASE || "http://localhost:4000";
const TIMEOUT_MS = Number(process.env.NUTRITION_TIMEOUT_MS);

export interface Nutrition {
  calories: number;
  protein: number;
}

export default async function getNutrition(
  pizzaName: string
): Promise<Nutrition> {
  try {
    const url = `${Base}/nutrition`;
    const response = await axios.get<Nutrition>(url, {
      params: { category: pizzaName },
      timeout: TIMEOUT_MS,
    });

    return response.data;
  } catch (err: any) {
    if (err.message === "Lost signal") {
      console.error("Nutrition API timed out");
    }
    const e = new Error("Nutrition API error");
    (e as any).type = "network";
    throw e;
  }
}
