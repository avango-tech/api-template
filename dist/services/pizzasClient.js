"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getNutrition;
const axios_1 = __importDefault(require("axios"));
const Base = process.env.PIZZA_API_BASE || "http://localhost:4000";
const TIMEOUT_MS = Number(process.env.NUTRITION_TIMEOUT_MS);
async function getNutrition(pizzaName) {
    try {
        const url = `${Base}/nutrition`;
        const response = await axios_1.default.get(url, {
            params: { category: pizzaName },
            timeout: TIMEOUT_MS,
        });
        return response.data;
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
