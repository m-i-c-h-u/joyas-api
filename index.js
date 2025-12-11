import express from "express";
import joyasRoutes from "./routes/joyas.routes.js";

const app = express();
app.use(express.json());

app.use("/", joyasRoutes);

app.listen(3000, () => console.log("Servidor encendido en puerto 3000"));
