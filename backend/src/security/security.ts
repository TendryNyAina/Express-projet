import { Request, Response, NextFunction } from "express";
import { config } from "../configuration/configuration";

export function checkApiKey(req: Request, res: Response, next: NextFunction) {
    const apiKey = req.headers["x-api-key"];

    if (apiKey === config.apiKey) {
        next();
    } else {
        res.status(401).send({ message: "Accès refusé" });
    }
}