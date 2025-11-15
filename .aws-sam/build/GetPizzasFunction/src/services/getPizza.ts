import { APIGatewayProxyHandler } from "aws-lambda";
import { getPizzaByCategory } from "../services/pizzaService";
import { log } from "../utils/logger";

export const handler: APIGatewayProxyHandler = async (event) => {
  const category = event.queryStringParameters?.category;
  log("info", "Request", { path: event.path, category });

  console.log("Received event:", JSON.stringify(event, null, 2));
  if (!category) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Missing category in path" }),
    };
  }

  try {
    const data = (await getPizzaByCategory(category)) || [];
    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (err: any) {
    const status = err.status || 500;
    log("error", "Error fetching pizzas", { err: err.message || err });

    return {
      statusCode: err.status || 500,
      body: JSON.stringify({ message: err.message || "Internal server error" }),
    };
  }
};
