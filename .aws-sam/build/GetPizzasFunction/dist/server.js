"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// @ts-ignore,
const path_1 = __importDefault(require("path"));
const json_server_1 = __importDefault(require("json-server"));
const server = json_server_1.default.create();
const router = json_server_1.default.router(path_1.default.join(__dirname, "./data/pizzas.json"));
const middlewares = json_server_1.default.defaults();
server.use(middlewares);
server.use((req, res, next) => {
    if (req.path !== "/nutrition") {
        return res
            .status(404)
            .json({ error: `This path ${req.path} does not exist` });
    }
    if (req.path === "/nutrition" && Object.keys(req.query).length > 0) {
        const validKeys = ["category"];
        const invalidKeys = Object.keys(req.query).filter((key) => !validKeys.includes(key));
        if (invalidKeys.length > 0) {
            return res.status(400).json({
                error: `Invalid query parameters(s): ${invalidKeys.join(", ")}. Allowed: ${validKeys}`,
            });
        }
    }
    next();
});
server.get("/nutrition", (req, res) => {
    const category = req.query.category?.toString().toLowerCase();
    const data = router.db.get("nutrition").value();
    if (!category) {
        return res.json({ message: "You must add the category you want", data });
    }
    const categoryData = data.find((item) => {
        console.log(item.categories.toString().toLowerCase());
        return item.categories.toString().toLowerCase().includes(category);
    });
    if (!categoryData) {
        return res.status(404).json({
            error: "Category not found",
            category: category,
        });
    }
    res.json(categoryData);
});
server.use(router);
const PORT = 4000;
server.listen(PORT, () => {
    console.log(`Mock Nutrition API is running at "http://localhost:${PORT}`);
});
