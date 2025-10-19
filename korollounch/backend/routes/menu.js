import { Router } from "express";
import { db } from "../db.js";

const r = Router();

r.get("/", (req, res) => {
    const data = db.get();
    res.json(data.menu || []);
});

export default r;
