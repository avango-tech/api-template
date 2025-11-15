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

  const categoryData = pizzasData.nutrition.find((item) => {
    return (
      item.categories.toString().toLowerCase() ===
      category.toString().toLowerCase()
    );
  });

  console.log("This is the category", categoryData);
  if (!categoryData) {
    const e = new Error("Category not found");
    (e as any).status = 404;
    e.message = `${category} is not a valid category`;
    throw e;
  }

  const pizzaList = categoryData.pizzas;
  const cached = getCached(category.toString().toLowerCase());
  if (cached) return cached;

  //const pizzaNames = categoryData.pizzas.map((p) => p.name);

  const enriched = await Promise.all(
    pizzaList.map(async (pizza) => {
      try {
        console.log("This are the pizzas", { ...pizza });
        const nutrition = await getNutrition(pizza.name, category);
        return { ...pizza, nutrition };
      } catch (err: any) {
        console.log("Falling back to local JSON nutrition");
        let e = new Error("This is the fault");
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
