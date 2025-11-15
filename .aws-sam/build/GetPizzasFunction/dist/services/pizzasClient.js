"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getNutrition;
const axios_1 = __importDefault(require("axios"));
const Base = process.env.PIZZA_API_BASE || "http://localhost:4000";
const TIMEOUT_MS = Number(process.env.NUTRITION_TIMEOUT_MS);
async function getNutrition(pizzaName, category) {
    try {
        const url = `${Base}/nutrition`;
        const response = await axios_1.default.get(url, {
            params: { category: category },
            timeout: TIMEOUT_MS,
        });
        const categoryData = response.data;
        const pizza = categoryData.pizzas.find((p) => p.name.toString().toLowerCase() === pizzaName.toString().toLowerCase());
        if (!pizza) {
            throw new Error(`Nutrition for pizza "${pizzaName}" not found`);
        }
        return pizza.nutrition;
    }
    catch (err) {
        if (err.message === "Lost signal") {
            console.error("Nutrition API timed out");
        }
        const e = new Error("Nutrition API error");
        e.type = "network";
        throw e;
    }
}
