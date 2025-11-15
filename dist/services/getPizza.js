"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const pizzaService_1 = require("../services/pizzaService");
const logger_1 = require("../utils/logger");
const handler = async (event) => {
    const category = event.queryStringParameters?.category;
    (0, logger_1.log)("info", "Request", { path: event.path, category });
    console.log("Received event:", JSON.stringify(event, null, 2));
    if (!category) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: "Missing category in path" }),
        };
    }
    try {
        const data = (await (0, pizzaService_1.getPizzaByCategory)(category)) || [];
        return {
            statusCode: 200,
            body: JSON.stringify(data),
        };
    }
    catch (err) {
        const status = err.status || 500;
        (0, logger_1.log)("error", "Error fetching pizzas", { err: err.message || err });
        return {
            statusCode: err.status || 500,
            body: JSON.stringify({ message: err.message || "Internal server error" }),
        };
    }
};
exports.handler = handler;
