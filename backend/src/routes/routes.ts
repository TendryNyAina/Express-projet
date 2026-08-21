import { Express, Router } from "express";
import { StudentController } from "../controller/controller";
import { checkApiKey } from "../security/security";

export function setRoutes(app: Express) {
    const router = Router();
    const controller = new StudentController();

    router.get("/students", checkApiKey, (req, res) => controller.getAll(req, res));
    router.get("/students/:id", checkApiKey, (req, res) => controller.getById(req, res));
    router.post("/students", checkApiKey, (req, res) => controller.create(req, res));
    router.put("/students/:id", checkApiKey, (req, res) => controller.update(req, res));
    router.delete("/students/:id", checkApiKey, (req, res) => controller.delete(req, res));

    app.use("/api", router);
}