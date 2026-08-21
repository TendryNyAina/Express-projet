import express from "express";
import { config } from "./configuration/configuration";
import { setRoutes } from "./routes/routes";

const app = express();

app.use(express.json());

setRoutes(app);

app.listen(config.port, () => {
    console.log(`Serveur démarré sur le port ${config.port}`);
});