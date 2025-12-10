import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const createToken = (email) => {
    return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
};
