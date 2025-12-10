import { Router } from "express";
import { pool } from "../database/db.js";
import bcrypt from "bcrypt";
import { validateCredentials } from "../middlewares/validateCredentials.js";
import { createToken } from "../utils/jwt.js";

const router = Router();

router.post("/login", validateCredentials, async (req, res) => {
    try {
        const { email, password } = req.body;

        const { rows } = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        const user = rows[0];

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(403).json({ error: "Credenciales inválidas" });
        }

        const token = createToken(email);

        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
