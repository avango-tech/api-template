# Pizza Menu API (AWS SAM + TypeScript)

## Overview

Build a real-world, serverless API using **AWS SAM**, **TypeScript**, and implement **integration tests with mocked external services**.
The service should return all **pizzas** for a given **category**. Additionally, enrich each pizza with **nutritional information**, simulating a call to an external service (like a nutrition API or food database).

---

## Requirements

### Functionality

Implement one endpoint:

```
GET /pizzas/{category}
```

Where `category` is a pizza category (e.g., `vegetarian`, `meat-lovers`, `seafood`, `classic`).

**Response Example:**

```json
{
  "category": "vegetarian",
  "pizzas": [
    {
      "name": "Margherita",
      "nutrition": { "calories": 250, "protein": 12 }
    },
    {
      "name": "Veggie Supreme",
      "nutrition": { "calories": 280, "protein": 14 }
    }
  ]
}
```

**Data Source**
* Use a **hardcoded or local JSON file** with categories and pizzas (you may use ~5 categories for demo).
* For each pizza, simulate enrichment with nutrition data using a **call to an external nutrition API**.

---

## Technical Requirements

* Use **AWS SAM** for infrastructure setup (API Gateway + Lambda).
* Use **TypeScript** for all code.
* Structure your project cleanly (`src/`, `tests/`, etc.).
* Implement **integration tests** that run locally using `sam local start-api`.

**Write tests that:**
* Start the API locally and call the real `/pizzas/{category}` endpoint.
* Mock external API calls (for nutrition data) - Use **mocks** for all external API calls in your tests (e.g., with `nock`).
* Validate:

  * Correct response structure.
  * Proper handling of invalid categories.
  * Error handling if enrichment fails.

**Bonus Points**
* Use environment variables for external API keys or base URLs.
* Add logging middleware or simple input validation.
* Handle timeouts and errors from external APIs gracefully.
* Support caching (in-memory or simulated) for repeated category lookups.
