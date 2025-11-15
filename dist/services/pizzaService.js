"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPizzaByCategory = getPizzaByCategory;
const pizzas_json_1 = __importDefault(require("../data/pizzas.json"));
const pizzasClient_1 = __importDefault(require("./pizzasClient"));
const cache_1 = require("./cache");
const cache_2 = require("./cache");
async function getPizzaByCategory(category) {
    console.log("Normalized Category:", category);
    console.log("Available categories:", pizzas_json_1.default.nutrition.map((i) => i.categories));
    const categoryData = pizzas_json_1.default.nutrition.find((item) => {
        return (item.categories.toString().toLowerCase() ===
            category.toString().toLowerCase());
    });
    console.log("This is the category", categoryData);
    if (!categoryData) {
        const e = new Error("Category not found");
        e.status = 404;
        e.message = `${category} is not a valid category`;
        throw e;
    }
    const pizzaList = categoryData.pizzas;
    const cached = (0, cache_1.getCached)(category.toString().toLowerCase());
    if (cached)
        return cached;
    //const pizzaNames = categoryData.pizzas.map((p) => p.name);
    const enriched = await Promise.all(pizzaList.map(async (pizza) => {
        try {
            console.log("This are the pizzas", { ...pizza });
            const nutrition = await (0, pizzasClient_1.default)(pizza.name, category);
            return { ...pizza, nutrition };
        }
        catch (err) {
            console.log("Falling back to local JSON nutrition");
            let e = new Error("This is the fault");
            return {
                ...pizza,
                nutrition: null,
                nutritionError: err.message || "error",
            };
        }
    }));
    const result = { category, pizzas: enriched };
    (0, cache_2.setCached)(category, result, 30000);
    return result;
}
