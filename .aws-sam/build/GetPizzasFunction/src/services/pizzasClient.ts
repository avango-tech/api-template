import axios from "axios";

const Base = process.env.PIZZA_API_BASE || "http://localhost:4000";
const TIMEOUT_MS = Number(process.env.NUTRITION_TIMEOUT_MS);

export interface Pizza {
  name: string;
  nutrition: Nutrition;
}

export interface NutritionCategory {
  categories: string;
  pizzas: Pizza[];
}

export interface Nutrition {
  calories: number;
  protein: number;
}

export default async function getNutrition(
  pizzaName: string,
  category: string
): Promise<Nutrition> {
  try {
    const url = `${Base}/nutrition`;
    const response = await axios.get<NutritionCategory>(url, {
      params: { category: category },
      timeout: TIMEOUT_MS,
    });

    const categoryData = response.data;
    const pizza = categoryData.pizzas.find(
      (p) =>
        p.name.toString().toLowerCase() === pizzaName.toString().toLowerCase()
    );
    if (!pizza) {
      throw new Error(`Nutrition for pizza "${pizzaName}" not found`);
    }
    return pizza.nutrition;
  } catch (err: any) {
    if (err.message === "Lost signal") {
      console.error("Nutrition API timed out");
    }
    const e = new Error("Nutrition API error");
    (e as any).type = "network";
    throw e;
  }
}
