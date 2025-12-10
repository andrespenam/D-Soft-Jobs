import { Router } from "express";
import { pool } from "../database/db.js";
import bcrypt from "bcrypt";
import { validateCredentials } from "../middlewares/validateCredentials.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = Router();

/* REGISTRO */
router.post("/usuarios", validateCredentials, async (req, res) => {
    try {
        const { email, password, rol, lenguage } = req.body;

        const encrypted = await bcrypt.hash(password, 10);

        const query = `
      INSERT INTO usuarios (email, password, rol, lenguage)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, rol, lenguage
    `;

        const { rows } = await pool.query(query, [email, encrypted, rol, lenguage]);

        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/* PERFIL PROTEGIDO */
router.get("/usuarios", verifyToken, async (req, res) => {
    try {
        const { rows } = await pool.query("SELECT * FROM usuarios WHERE email = $1", [req.email]);

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
