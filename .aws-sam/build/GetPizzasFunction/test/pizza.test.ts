import nock from "nock";
import { handler } from "../src/services/getPizza";
import {
  APIGatewayProxyEvent,
  Context,
  Callback,
  APIGatewayProxyResult,
} from "aws-lambda";

const NUTRITION_BASE = "http://fake-nutrition.test";
process.env.PIZZA_API_BASE = NUTRITION_BASE;

async function invokeHandler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  return new Promise((resolve, reject) => {
    const context = {} as Context;
    const callback: Callback<APIGatewayProxyResult> = (err, result) => {
      if (err) reject(err);
      else resolve(result as APIGatewayProxyResult);
    };

    const maybePromise = handler(event, context, callback);
    if (maybePromise && typeof maybePromise.then === "function") {
      maybePromise.then(resolve).catch(reject);
    }
  });
}

describe("getPizza handler", () => {
  afterEach(() => {
    nock.cleanAll();
  });

  /*test("returns pizzas for vegetarian category with nutrition", async () => {
    nock(NUTRITION_BASE)
      .get("/nutrition")
      .query(true)
      .reply(200, { calories: 250, protein: 12 });

    const event = {
      pathParameters: { category: "vegetarian" },
      path: "/nutrition/vegetarian",
    } as unknown as APIGatewayProxyEvent;

    const result = await invokeHandler(event);
    expect(result.statusCode).toBe(200);

    const body = JSON.parse(result.body);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const pizza of body) {
      expect(pizza).toHaveProperty("name");
      expect(pizza).toHaveProperty("nutrition");
      expect(pizza.nutrition).toHaveProperty("calories", 250);
      expect(pizza.nutrition).toHaveProperty("protein", 12);
    }
  });*/

  test("returns 400 if category missing", async () => {
    const event = {
      pathParameters: {},
      path: "/nutrition/",
    } as unknown as APIGatewayProxyEvent;

    const result = await invokeHandler(event);
    expect(result.statusCode).toBe(400);

    const body = JSON.parse(result.body);
    expect(body.message).toMatch(/Missing category/i);
  });

  test("handles nutrition API failure gracefully", async () => {
    nock(NUTRITION_BASE)
      .get("/nutrition")
      .query(true)
      .reply(500, { error: "boom" });

    const event = {
      pathParameters: { category: "vegetarian" },
      path: "/nutrition/vegetarian",
    } as unknown as APIGatewayProxyEvent;

    const result = await invokeHandler(event);
    expect(result.statusCode).toBe(200);

    const body = JSON.parse(result.body);
    for (const pizza of body) {
      expect(pizza.nutrition === null || pizza.nutritionError).toBeTruthy();
    }
  });

  test("returns 404 for unknown category", async () => {
    const event = {
      pathParameters: { category: "unknown-category" },
      path: "/nutrition/unknown-category",
    } as unknown as APIGatewayProxyEvent;

    const result = await invokeHandler(event);
    expect(result.statusCode).toBe(404);

    const body = JSON.parse(result.body);
    expect(body.message).toMatch(/not found/i);
  });
});
