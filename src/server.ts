// @ts-ignore,
import path from "path";
import { Request, Response, NextFunction } from "express";
import jsonServer from "json-server";
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "./data/pizzas.json"));
const middlewares = jsonServer.defaults();

server.use(middlewares);

server.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path === "/nutrition" && Object.keys(req.query).length > 0) {
    const validKeys = ["category"];
    const invalidKeys = Object.keys(req.query).filter(
      (key) => !validKeys.includes(key)
    );
    if (invalidKeys.length > 0) {
      return res.status(400).json({
        error: `Invalid query parameters(s): ${invalidKeys.join(
          ", "
        )}. Allowed: ${validKeys}`,
      });
    }
  }
  next();
});

server.use(router);
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Mock Nutrition API is running at "http://localhost:${PORT}`);
});
