import express from "express";
import cors from "cors";
import morgan  from "morgan";
import helmet from "helmet";
import menuRouters from "./routes/menu.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// проверка на жизнеспособность сервера
app.get("/api/health", (req, res) => {
    res.json({
        ok: true, 
        service: "Korolounch",
        time: new Date().toISOString()
    });
});

app.use("/api/menu", menuRouters);

app.use((req, res) => {
    res.status(404).json({error: "Not Found"});
});

app.use((err, req, res, next) => {
    console.log(err);
    res.status(err.status || 500).json({error: err.message || "Server error"});
});

app.use(express.json({
    limit: "1mb"
}));

app.use(helmet());

app.listen(PORT, () => {
    console.log("Сервер запущен на http://localhost:${PORT}");
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use("/", express.static(path.join(__dirname, "../frontend")));