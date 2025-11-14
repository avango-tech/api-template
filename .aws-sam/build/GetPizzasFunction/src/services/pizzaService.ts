import pizzasData from "../data/pizzas.json";
import getNutrition from "./pizzasClient";
import { getCached } from "./cache";
import { setCached } from "./cache";
import capitalize from "../utils/capitalize";
export async function getPizzaByCategory(category: string) {
  console.log("Normalized Category:", category);
  console.log(
    "Available categories:",
    pizzasData.nutrition.map((i) => i.categories)
  );

  const categoryData = pizzasData.nutrition.find((item) =>
    item.categories.toLowerCase().includes(category.toLowerCase())
  );

  console.log("This is the category", categoryData);
  if (!categoryData) {
    const e = new Error("Category not found");
    (e as any).status = 404;
    throw e;
  }

  const pizzaList = categoryData.pizzas;
  const cached = getCached(category);
  if (cached) return cached;

  //const pizzaNames = categoryData.pizzas.map((p) => p.name);

  const enriched = await Promise.all(
    pizzaList.map(async (pizza) => {
      try {
        const nutrition = await getNutrition(pizza.name);
        return { ...pizza };
      } catch (err: any) {
        console.log("Falling back to local JSON nutrition");
        let e = new Error("This is the fault");
        throw e;
        return {
          ...pizza,
          nutrition: null,
          nutritionError: err.message || "error",
        };
      }
    })
  );

  const result = { category, pizzas: enriched };
  setCached(category, result, 30000);
  return result;
}
