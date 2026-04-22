import jwt from "jsonwebtoken";

export function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // format: Bearer TOKEN
    if (!authHeader) {
        return res.status(401).json({
            message: "Token tidak ada"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "secretkey");

        req.user = decoded; // simpan data user
        next();

    } catch (error) {
        return res.status(403).json({
            message: "Token tidak valid"
        });
    }
}