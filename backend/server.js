import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { logRequests } from "./middlewares/logRequests.js";

import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(logRequests);

app.use("/", authRoutes);
app.use("/", usersRoutes);

app.use((err, req, res, next) => {
    console.error("ERROR:", err);
    res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(process.env.PORT, () =>
    console.log(`🚀 Servidor corriendo en puerto ${process.env.PORT}`)
);
